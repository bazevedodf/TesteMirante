import { Component, OnInit, inject, signal } from '@angular/core';
import { FiltroLote, InstituicaoOption, Lote } from '../../core/models';
import { DominioService } from '../../core/services/dominio.service';
import { LoteService } from '../../core/services/lote.service';
import {
  AcaoBarraLote,
  BarraAcoesLoteComponent,
} from '../../shared/components/barra-acoes-lote/barra-acoes-lote.component';
import { FiltrosLoteComponent } from '../../shared/components/filtros-lote/filtros-lote.component';
import { PaginacaoComponent } from '../../shared/components/paginacao/paginacao.component';
import { TabelaLotesComponent } from '../../shared/components/tabela-lotes/tabela-lotes.component';

@Component({
  selector: 'app-consulta-lotes-page',
  imports: [
    FiltrosLoteComponent,
    BarraAcoesLoteComponent,
    TabelaLotesComponent,
    PaginacaoComponent,
  ],
  templateUrl: './consulta-lotes.page.html',
  styleUrl: './consulta-lotes.page.scss',
})
export class ConsultaLotesPageComponent implements OnInit {
  private readonly dominioService = inject(DominioService);
  private readonly loteService = inject(LoteService);

  readonly pageSize = 5;

  readonly instituicoes = signal<InstituicaoOption[]>([]);
  readonly lotes = signal<Lote[]>([]);
  readonly selecionadosIds = signal<number[]>([]);
  readonly paginaAtual = signal(1);
  readonly totalPages = signal(1);
  readonly totalItems = signal(0);
  readonly carregando = signal(false);
  readonly pesquisaRealizada = signal(false);
  readonly erro = signal<string | null>(null);
  readonly feedback = signal<string | null>(null);
  readonly filtroAtual = signal<FiltroLote>({});

  ngOnInit(): void {
    this.dominioService.listarInstituicoes().subscribe({
      next: (lista) => this.instituicoes.set(lista),
    });
  }

  aoPesquisar(filtro: FiltroLote): void {
    this.filtroAtual.set(filtro);
    this.paginaAtual.set(1);
    this.selecionadosIds.set([]);
    this.pesquisaRealizada.set(true);
    this.buscarLotes();
  }

  aoLimpar(): void {
    this.filtroAtual.set({});
    this.paginaAtual.set(1);
    this.selecionadosIds.set([]);
    this.lotes.set([]);
    this.totalItems.set(0);
    this.totalPages.set(1);
    this.erro.set(null);
    this.feedback.set(null);
    this.pesquisaRealizada.set(false);
  }

  aoMudarPagina(pagina: number): void {
    this.paginaAtual.set(pagina);
    this.selecionadosIds.set([]);
    this.buscarLotes();
  }

  alternarSelecao(id: number): void {
    this.selecionadosIds.update((atual) =>
      atual.includes(id) ? atual.filter((item) => item !== id) : [...atual, id]
    );
  }

  alternarTodos(selecionar: boolean): void {
    if (!selecionar) {
      this.selecionadosIds.set([]);
      return;
    }
    this.selecionadosIds.set(this.lotes().map((l) => l.id));
  }

  executarAcaoBarra(acao: AcaoBarraLote): void {
    const ids = this.selecionadosIds();
    this.feedback.set(null);

    switch (acao) {
      case 'confirmar':
        this.carregando.set(true);
        this.loteService.confirmarLotes(ids).subscribe({
          next: () => {
            this.feedback.set(`${ids.length} lote(s) confirmado(s) com sucesso.`);
            this.selecionadosIds.set([]);
            this.buscarLotes();
          },
        });
        break;

      case 'enviar':
        this.carregando.set(true);
        this.loteService.enviarLotes(ids).subscribe({
          next: () => {
            this.feedback.set(`${ids.length} lote(s) enviado(s) com sucesso.`);
            this.selecionadosIds.set([]);
            this.buscarLotes();
          },
        });
        break;

      case 'excluir':
        this.carregando.set(true);
        this.loteService.excluirLotes(ids).subscribe({
          next: () => {
            this.feedback.set(`Lote #${ids[0]} excluído com sucesso.`);
            this.selecionadosIds.set([]);
            this.buscarLotes();
          },
        });
        break;

      case 'justificativa': {
        const lote = this.lotes().find((item) => item.id === ids[0]);
        this.feedback.set(
          lote?.justificativa
            ? `Justificativa do Lote #${lote.id}: "${lote.justificativa}"`
            : `O Lote #${ids[0]} não possui justificativa registrada.`
        );
        break;
      }

      case 'incluir':
      case 'alterar':
      case 'visualizar':
        this.feedback.set(
          `Ação "${acao.toUpperCase()}" pronta — o fluxo de Lançamentos e Modal será conectado na Fase 7.`
        );
        break;
    }
  }

  buscarLotes(simularErro = false): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.loteService
      .pesquisarLotes(
        this.filtroAtual(),
        { page: this.paginaAtual(), pageSize: this.pageSize },
        simularErro
      )
      .subscribe({
        next: (resposta) => {
          this.lotes.set(resposta.items);
          this.totalItems.set(resposta.totalItems);
          this.totalPages.set(resposta.totalPages);
          this.paginaAtual.set(resposta.page);
          this.carregando.set(false);
        },
        error: (err: Error) => {
          this.erro.set(err.message || 'Erro ao consultar lotes.');
          this.carregando.set(false);
        },
      });
  }
}
