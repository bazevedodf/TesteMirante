import { Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FiltroLote, InstituicaoOption, SituacaoLote } from '../../../core/models';
import { BrlCurrencyMaskDirective } from '../../directives/brl-currency-mask.directive';
import { dataValidaValidator, faixaDeAteValidator } from '../../validators/faixa-valores.validator';

@Component({
  selector: 'app-filtros-lote',
  imports: [ReactiveFormsModule, BrlCurrencyMaskDirective],
  templateUrl: './filtros-lote.component.html',
  styleUrl: './filtros-lote.component.scss',
})
export class FiltrosLoteComponent {
  private readonly fb = inject(FormBuilder);

  readonly instituicoes = input<InstituicaoOption[]>([]);
  readonly carregando = input(false);

  readonly pesquisar = output<FiltroLote>();
  readonly limpar = output<void>();

  readonly expandido = signal(true);

  readonly situacoes: Array<{ valor: SituacaoLote | 'TODAS'; label: string }> = [
    { valor: 'TODAS', label: 'TODAS' },
    { valor: 'Aberto', label: 'Aberto' },
    { valor: 'Enviado', label: 'Enviado' },
    { valor: 'Confirmado', label: 'Confirmado' },
  ];

  readonly form = this.fb.group(
    {
      instituicaoResp: [''],
      instituicao: [''],
      situacao: ['TODAS' as SituacaoLote | 'TODAS'],
      idLoteDe: [null as number | null],
      idLoteAte: [null as number | null],
      valorDe: [null as number | null],
      valorAte: [null as number | null],
      dataEntradaDe: [null as string | null, [dataValidaValidator()]],
      dataEntradaAte: [null as string | null, [dataValidaValidator()]],
    },
    {
      validators: [
        faixaDeAteValidator('idLoteDe', 'idLoteAte', 'numero'),
        faixaDeAteValidator('valorDe', 'valorAte', 'numero'),
        faixaDeAteValidator('dataEntradaDe', 'dataEntradaAte', 'data'),
      ],
    }
  );

  alternarExpansao(): void {
    this.expandido.update((atual) => !atual);
  }

  temErroFaixa(campoDe: string): boolean {
    const erro = this.form.errors?.['faixaInvalida'];
    return Boolean(erro && erro.campoDe === campoDe);
  }

  temErroData(campo: 'dataEntradaDe' | 'dataEntradaAte'): boolean {
    return Boolean(this.form.get(campo)?.errors?.['dataInvalida']);
  }

  aoPesquisar(): void {
    if (this.form.invalid || this.carregando()) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    this.pesquisar.emit({
      instituicaoResp: v.instituicaoResp || undefined,
      instituicao: v.instituicao || undefined,
      situacao: v.situacao ?? 'TODAS',
      idLoteDe: v.idLoteDe,
      idLoteAte: v.idLoteAte,
      valorDe: v.valorDe,
      valorAte: v.valorAte,
      dataEntradaDe: v.dataEntradaDe || null,
      dataEntradaAte: v.dataEntradaAte || null,
    });
  }

  aoLimpar(): void {
    this.form.reset({
      instituicaoResp: '',
      instituicao: '',
      situacao: 'TODAS',
      idLoteDe: null,
      idLoteAte: null,
      valorDe: null,
      valorAte: null,
      dataEntradaDe: null,
      dataEntradaAte: null,
    });
    this.limpar.emit();
  }
}
