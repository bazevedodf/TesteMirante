import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-paginacao',
  imports: [],
  templateUrl: './paginacao.component.html',
  styleUrl: './paginacao.component.scss',
})
export class PaginacaoComponent {
  readonly paginaAtual = input(1);
  readonly totalPages = input(1);
  readonly totalItems = input(0);

  readonly mudarPagina = output<number>();

  readonly paginas = computed(() => {
    const total = Math.max(1, this.totalPages());
    return Array.from({ length: total }, (_, idx) => idx + 1);
  });

  irPara(pagina: number): void {
    const alvo = Math.min(Math.max(1, pagina), Math.max(1, this.totalPages()));
    if (alvo !== this.paginaAtual()) {
      this.mudarPagina.emit(alvo);
    }
  }
}

