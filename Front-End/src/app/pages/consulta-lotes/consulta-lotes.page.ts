import { Component, OnInit, inject, signal } from '@angular/core';
import { FiltroLote, InstituicaoOption, Lote } from '../../core/models';
import { DominioService } from '../../core/services/dominio.service';
import { LoteService } from '../../core/services/lote.service';
import { FiltrosLoteComponent } from '../../shared/components/filtros-lote/filtros-lote.component';

@Component({
  selector: 'app-consulta-lotes-page',
  imports: [FiltrosLoteComponent],
  templateUrl: './consulta-lotes.page.html',
  styleUrl: './consulta-lotes.page.scss',
})
export class ConsultaLotesPageComponent implements OnInit {
  private readonly dominioService = inject(DominioService);
  private readonly loteService = inject(LoteService);

  readonly instituicoes = signal<InstituicaoOption[]>([]);
  readonly lotes = signal<Lote[]>([]);
  readonly totalItems = signal(0);
  readonly carregando = signal(false);
  readonly erro = signal<string | null>(null);
  readonly filtroAtual = signal<FiltroLote>({});

  ngOnInit(): void {
    this.dominioService.listarInstituicoes().subscribe({
      next: (lista) => this.instituicoes.set(lista),
    });
    this.buscarLotes();
  }

  aoPesquisar(filtro: FiltroLote): void {
    this.filtroAtual.set(filtro);
    this.buscarLotes();
  }

  aoLimpar(): void {
    this.filtroAtual.set({});
    this.buscarLotes();
  }

  buscarLotes(simularErro = false): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.loteService
      .pesquisarLotes(this.filtroAtual(), { page: 1, pageSize: 5 }, simularErro)
      .subscribe({
        next: (resposta) => {
          this.lotes.set(resposta.items);
          this.totalItems.set(resposta.totalItems);
          this.carregando.set(false);
        },
        error: (err: Error) => {
          this.erro.set(err.message || 'Erro ao consultar lotes.');
          this.carregando.set(false);
        },
      });
  }
}
