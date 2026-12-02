import {
  Component,
  HostListener,
  OnInit,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import {
  AnexoLancamento,
  ContaCorrente,
  EventoContabil,
  HistoricoOption,
  Lancamento,
  LancamentoFormPayload,
  PaOption,
} from '../../../core/models';
import { BrlCurrencyMaskDirective } from '../../directives/brl-currency-mask.directive';

export type ModoLancamentoModal = 'incluir' | 'alterar' | 'visualizar';

export interface ConfirmacaoLancamentoEvento {
  payload: LancamentoFormPayload;
  manterDados: boolean;
}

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
  readonly eventoSelecionado = input<EventoContabil | null>(null);
  readonly subModalAberto = input(false);
  readonly salvando = input(false);

  readonly buscarConta = output<string>();
  readonly abrirPesquisaEvento = output<void>();
  readonly confirmar = output<ConfirmacaoLancamentoEvento>();
  readonly fechar = output<void>();

  readonly anexos = signal<AnexoLancamento[]>([]);
  readonly anexoSelecionadoId = signal<number | null>(null);
  readonly anexoFeedback = signal<string | null>(null);
  readonly manterDados = signal(false);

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
    this.modo() === 'alterar' ? 'SALVAR' : 'INCLUIR'
  );

  readonly form = this.fb.group({
    contaCorrente: ['', [Validators.required]],
    valor: [null as number | null, [Validators.required, Validators.min(0.01)]],
    historico: ['Lançamento Manual', [Validators.required]],
    estorno: [false],
    documento: ['', [Validators.required]],
    descricao: [''],
    pa: ['', [Validators.required]],
    idEvento: [null as number | null],
    complHistorico: ['', [Validators.required]],
    idDocCsc: [''],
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
      const evento = this.eventoSelecionado();
      if (evento) {
        this.form.controls.idEvento.setValue(evento.id, { emitEvent: false });
      }
    });

    effect(() => {
      const inicial = this.lancamentoInicial();
      const leitura = this.somenteLeitura();

      if (inicial) {
        this.anexos.set(inicial.anexos ? [...inicial.anexos] : []);
        this.form.reset(
          {
            contaCorrente: inicial.contaCorrente,
            valor: inicial.valor,
            historico: inicial.historico,
            estorno: inicial.estorno,
            documento: inicial.documento,
            descricao: inicial.descricao ?? '',
            pa: inicial.pa,
            idEvento: inicial.idEvento ?? null,
            complHistorico: inicial.complHistorico ?? '',
            idDocCsc: inicial.idDocCsc ?? '',
          },
          { emitEvent: false }
        );
      } else {
        this.anexos.set([]);
        this.form.reset(
          {
            contaCorrente: '',
            valor: null,
            historico: 'Lançamento Manual',
            estorno: false,
            documento: '',
            descricao: '',
            pa: this.pas()[0]?.descricao ?? '',
            idEvento: null,
            complHistorico: '',
            idDocCsc: '',
          },
          { emitEvent: false }
        );
      }

      this.anexoSelecionadoId.set(null);
      this.anexoFeedback.set(null);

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
    if (!this.salvando() && !this.subModalAberto()) {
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

  aoSelecionarArquivo(event: Event): void {
    const input = event.target as HTMLInputElement;
    const arquivo = input.files?.[0];
    if (!arquivo) {
      return;
    }

    const agora = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const dataFormatada =
      `${pad(agora.getDate())}/${pad(agora.getMonth() + 1)}/${agora.getFullYear()} ` +
      `${pad(agora.getHours())}:${pad(agora.getMinutes())}`;

    const novoAnexo: AnexoLancamento = {
      id: Date.now(),
      nomeReduzido: arquivo.name,
      descricao: arquivo.name,
      dataInclusao: dataFormatada,
      idUsuario: 'gearqc0300_00',
    };

    this.anexos.update((lista) => [...lista, novoAnexo]);
    this.anexoSelecionadoId.set(novoAnexo.id);
    this.anexoFeedback.set(null);
    input.value = '';
  }

  visualizarAnexo(): void {
    const anexo = this.anexos().find((a) => a.id === this.anexoSelecionadoId());
    if (anexo) {
      this.anexoFeedback.set(
        `Visualizando anexo: ${anexo.nomeReduzido} (incluído em ${anexo.dataInclusao}).`
      );
    }
  }

  excluirAnexo(): void {
    const id = this.anexoSelecionadoId();
    if (id === null) {
      return;
    }
    this.anexos.update((lista) => lista.filter((a) => a.id !== id));
    this.anexoSelecionadoId.set(null);
    this.anexoFeedback.set(null);
  }

  alternarManterDados(event: Event): void {
    this.manterDados.set((event.target as HTMLInputElement).checked);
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
      payload: {
        contaCorrente: (v.contaCorrente ?? '').trim(),
        nomeTitular: titular,
        valor: Number(v.valor),
        historico: v.historico ?? 'Lançamento Manual',
        estorno: Boolean(v.estorno),
        documento: (v.documento ?? '').trim(),
        descricao: v.descricao ?? '',
        pa: v.pa ?? '',
        idEvento: v.idEvento ?? null,
        descricaoEvento:
          this.eventoSelecionado()?.descricao ??
          this.lancamentoInicial()?.descricaoEvento,
        complHistorico: v.complHistorico ?? '',
        idDocCsc: v.idDocCsc ?? '',
        anexos: this.anexos(),
      },
      manterDados: this.modo() === 'incluir' && this.manterDados(),
    });
  }

  campoInvalido(nome: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[nome];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }
}
