import {
  Component,
  HostListener,
  OnInit,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import {
  ContaCorrente,
  HistoricoOption,
  Lancamento,
  LancamentoFormPayload,
  PaOption,
} from '../../../core/models';
import { BrlCurrencyMaskDirective } from '../../directives/brl-currency-mask.directive';

export type ModoLancamentoModal = 'incluir' | 'alterar' | 'visualizar';

@Component({
  selector: 'app-lancamento-modal',
  imports: [ReactiveFormsModule, BrlCurrencyMaskDirective],
  templateUrl: './lancamento-modal.component.html',
  styleUrl: './lancamento-modal.component.scss',
})
export class LancamentoModalComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  readonly modo = input<ModoLancamentoModal>('incluir');
  readonly lancamentoInicial = input<Lancamento | null>(null);
  readonly historicos = input<HistoricoOption[]>([]);
  readonly pas = input<PaOption[]>([]);
  readonly contaEncontrada = input<ContaCorrente | null>(null);
  readonly erroConta = input<string | null>(null);
  readonly buscandoConta = input(false);
  readonly salvando = input(false);

  readonly buscarConta = output<string>();
  readonly confirmar = output<LancamentoFormPayload>();
  readonly fechar = output<void>();

  readonly somenteLeitura = computed(() => this.modo() === 'visualizar');

  readonly tituloModal = computed(() => {
    switch (this.modo()) {
      case 'alterar':
        return 'ALTERAR LANÇAMENTO';
      case 'visualizar':
        return 'VISUALIZAR LANÇAMENTO';
      default:
        return 'INCLUIR LANÇAMENTO';
    }
  });

  readonly textoBotaoConfirmar = computed(() =>
    this.modo() === 'alterar' ? 'Salvar Alterações' : 'Confirmar'
  );

  readonly form = this.fb.group({
    contaCorrente: ['', [Validators.required]],
    valor: [null as number | null, [Validators.required, Validators.min(0.01)]],
    historico: ['Lançamento Manual', [Validators.required]],
    estorno: [false],
    documento: ['', [Validators.required]],
    descricao: [''],
    pa: ['', [Validators.required]],
  });

  constructor() {
    this.form.controls.contaCorrente.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((valor) => {
        if (this.somenteLeitura()) {
          return;
        }
        const numero = (valor ?? '').trim();
        if (numero.length >= 3) {
          this.buscarConta.emit(numero);
        }
      });

    effect(() => {
      const inicial = this.lancamentoInicial();
      const leitura = this.somenteLeitura();

      if (inicial) {
        this.form.reset(
          {
            contaCorrente: inicial.contaCorrente,
            valor: inicial.valor,
            historico: inicial.historico,
            estorno: inicial.estorno,
            documento: inicial.documento,
            descricao: inicial.descricao ?? '',
            pa: inicial.pa,
          },
          { emitEvent: false }
        );
      } else {
        this.form.reset(
          {
            contaCorrente: '',
            valor: null,
            historico: 'Lançamento Manual',
            estorno: false,
            documento: '',
            descricao: '',
            pa: this.pas()[0]?.descricao ?? '',
          },
          { emitEvent: false }
        );
      }

      if (leitura) {
        this.form.disable({ emitEvent: false });
      } else {
        this.form.enable({ emitEvent: false });
      }
    });
  }

  ngOnInit(): void {
    const paAtual = this.form.controls.pa.value;
    if (!paAtual && this.pas().length > 0 && !this.lancamentoInicial()) {
      this.form.controls.pa.setValue(this.pas()[0].descricao, {
        emitEvent: false,
      });
    }
  }

  @HostListener('document:keydown.escape')
  aoPressionarEsc(): void {
    if (!this.salvando()) {
      this.fechar.emit();
    }
  }

  aoBuscarConta(): void {
    const numero = (this.form.controls.contaCorrente.value ?? '').trim();
    if (numero) {
      this.buscarConta.emit(numero);
    } else {
      this.form.controls.contaCorrente.markAsTouched();
    }
  }

  contaValidada(): boolean {
    const conta = this.contaEncontrada();
    const digitado = (this.form.controls.contaCorrente.value ?? '').trim();
    return Boolean(conta && conta.numero === digitado && !this.erroConta());
  }

  podeConfirmar(): boolean {
    return (
      !this.somenteLeitura() &&
      this.form.valid &&
      this.contaValidada() &&
      !this.buscandoConta() &&
      !this.salvando()
    );
  }

  aoConfirmar(): void {
    if (!this.podeConfirmar()) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const titular = this.contaEncontrada()?.titular ?? '';

    this.confirmar.emit({
      contaCorrente: (v.contaCorrente ?? '').trim(),
      nomeTitular: titular,
      valor: Number(v.valor),
      historico: v.historico ?? 'Lançamento Manual',
      estorno: Boolean(v.estorno),
      documento: (v.documento ?? '').trim(),
      descricao: v.descricao ?? '',
      pa: v.pa ?? '',
    });
  }

  campoInvalido(nome: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[nome];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }
}

