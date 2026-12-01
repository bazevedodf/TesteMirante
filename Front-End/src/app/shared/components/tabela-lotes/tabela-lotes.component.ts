import { Component, computed, input, output } from '@angular/core';
import { Lote } from '../../../core/models';
import { DataBrPipe } from '../../pipes/data-br.pipe';
import { MoedaBrPipe } from '../../pipes/moeda-br.pipe';

@Component({
  selector: 'app-tabela-lotes',
  imports: [MoedaBrPipe, DataBrPipe],
  templateUrl: './tabela-lotes.component.html',
  styleUrl: './tabela-lotes.component.scss',
})
export class TabelaLotesComponent {
  readonly lotes = input<Lote[]>([]);
  readonly selecionadosIds = input<number[]>([]);
  readonly carregando = input(false);

  readonly alternarSelecao = output<number>();
  readonly alternarTodos = output<boolean>();

  readonly todosSelecionados = computed(() => {
    const lista = this.lotes();
    if (lista.length === 0) {
      return false;
    }
    const ids = new Set(this.selecionadosIds());
    return lista.every((lote) => ids.has(lote.id));
  });

  estaSelecionado(id: number): boolean {
    return this.selecionadosIds().includes(id);
  }

  aoAlternarTodos(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.alternarTodos.emit(checked);
  }
}

