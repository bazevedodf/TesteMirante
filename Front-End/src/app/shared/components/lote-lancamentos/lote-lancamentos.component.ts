import { Component, computed, input, output, signal } from '@angular/core';
import { Lancamento, Lote } from '../../../core/models';
import { DataBrPipe } from '../../pipes/data-br.pipe';
import { MoedaBrPipe } from '../../pipes/moeda-br.pipe';

@Component({
  selector: 'app-lote-lancamentos',
  imports: [MoedaBrPipe, DataBrPipe],
  templateUrl: './lote-lancamentos.component.html',
  styleUrl: './lote-lancamentos.component.scss',
})
export class LoteLancamentosComponent {
  readonly lote = input.required<Lote>();
  readonly somenteLeitura = input(false);
  readonly carregando = input(false);

  readonly incluir = output<void>();
  readonly alterar = output<Lancamento>();
  readonly visualizar = output<Lancamento>();
  readonly duplicar = output<Lancamento>();
  readonly excluir = output<Lancamento>();
  readonly voltar = output<void>();

  readonly selecionadoId = signal<number | null>(null);

  readonly lancamentoSelecionado = computed(() => {
    const id = this.selecionadoId();
    if (id === null) {
      return null;
    }
    return this.lote().lancamentos.find((item) => item.id === id) ?? null;
  });

  selecionar(id: number): void {
    this.selecionadoId.update((atual) => (atual === id ? null : id));
  }

  aoDuplicar(): void {
    const item = this.lancamentoSelecionado();
    if (item) {
      this.duplicar.emit(item);
    }
  }

  aoVisualizar(): void {
    const item = this.lancamentoSelecionado();
    if (item) {
      this.visualizar.emit(item);
    }
  }

  aoAlterar(): void {
    const item = this.lancamentoSelecionado();
    if (item) {
      this.alterar.emit(item);
    }
  }

  aoExcluir(): void {
    const item = this.lancamentoSelecionado();
    if (item) {
      this.selecionadoId.set(null);
      this.excluir.emit(item);
    }
  }
}

