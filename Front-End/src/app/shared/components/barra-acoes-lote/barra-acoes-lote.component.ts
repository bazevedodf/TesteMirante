import { Component, computed, input, output } from '@angular/core';

export type AcaoBarraLote =
  | 'confirmar'
  | 'enviar'
  | 'justificativa'
  | 'incluir'
  | 'alterar'
  | 'excluir'
  | 'visualizar';

@Component({
  selector: 'app-barra-acoes-lote',
  imports: [],
  templateUrl: './barra-acoes-lote.component.html',
  styleUrl: './barra-acoes-lote.component.scss',
})
export class BarraAcoesLoteComponent {
  readonly quantidadeSelecionados = input(0);
  readonly carregando = input(false);

  readonly acao = output<AcaoBarraLote>();

  readonly algumSelecionado = computed(
    () => !this.carregando() && this.quantidadeSelecionados() > 0
  );

  readonly exatamenteUmSelecionado = computed(
    () => !this.carregando() && this.quantidadeSelecionados() === 1
  );

  emitir(tipo: AcaoBarraLote): void {
    this.acao.emit(tipo);
  }
}

