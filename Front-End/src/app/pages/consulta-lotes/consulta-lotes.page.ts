import { Component, OnInit, inject, signal } from '@angular/core';
import {
  ContaCorrente,
  EventoContabil,
  FiltroLote,
  HistoricoOption,
  InstituicaoOption,
  Lancamento,
  Lote,
  PaOption,
} from '../../core/models';
import { DominioService } from '../../core/services/dominio.service';
import { LoteService } from '../../core/services/lote.service';
import {
  AcaoBarraLote,
  BarraAcoesLoteComponent,
} from '../../shared/components/barra-acoes-lote/barra-acoes-lote.component';
import { FiltrosLoteComponent } from '../../shared/components/filtros-lote/filtros-lote.component';
import {
  ConfirmacaoLancamentoEvento,
  LancamentoModalComponent,
  ModoLancamentoModal,
} from '../../shared/components/lancamento-modal/lancamento-modal.component';
import { LoteLancamentosComponent } from '../../shared/components/lote-lancamentos/lote-lancamentos.component';
import { PaginacaoComponent } from '../../shared/components/paginacao/paginacao.component';
import {
  FiltroPesquisaEvento,
  PesquisaEventoModalComponent,
} from '../../shared/components/pesquisa-evento-modal/pesquisa-evento-modal.component';
import { TabelaLotesComponent } from '../../shared/components/tabela-lotes/tabela-lotes.component';

@Component({
  selector: 'app-consulta-lotes-page',
  imports: [
    FiltrosLoteComponent,
    BarraAcoesLoteComponent,
    TabelaLotesComponent,
    PaginacaoComponent,
    LoteLancamentosComponent,
    LancamentoModalComponent,
    PesquisaEventoModalComponent,
  ],
  templateUrl: './consulta-lotes.page.html',
  styleUrl: './consulta-lotes.page.scss',
})
export class ConsultaLotesPageComponent implements OnInit {
  private readonly dominioService = inject(DominioService);
  private readonly loteService = inject(LoteService);

  readonly pageSize = 5;

  readonly instituicoes = signal<InstituicaoOption[]>([]);
  readonly historicos = signal<HistoricoOption[]>([]);
  readonly pas = signal<PaOption[]>([]);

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

  // Estado da Tela 2 (Lote / Grade de Lançamentos + Modal)
  readonly loteAtivo = signal<Lote | null>(null);
  readonly loteSomenteLeitura = signal(false);
  readonly modalAberto = signal(false);
  readonly modoModal = signal<ModoLancamentoModal>('incluir');
  readonly lancamentoEmEdicao = signal<Lancamento | null>(null);
  readonly contaEncontrada = signal<ContaCorrente | null>(null);
  readonly erroConta = signal<string | null>(null);
  readonly buscandoConta = signal(false);
  readonly salvandoLancamento = signal(false);

  // Estado do sub-modal Pesquisa Evento
  readonly pesquisaEventoAberto = signal(false);
  readonly eventosLista = signal<EventoContabil[]>([]);
  readonly eventosPagina = signal(1);
  readonly eventosTotalPages = signal(1);
  readonly eventosCarregando = signal(false);
  readonly eventoSelecionado = signal<EventoContabil | null>(null);

  ngOnInit(): void {
    this.dominioService.listarInstituicoes().subscribe({
      next: (lista) => this.instituicoes.set(lista),
    });
    this.dominioService.listarHistoricos().subscribe({
      next: (lista) => this.historicos.set(lista),
    });
    this.dominioService.listarPas().subscribe({
      next: (lista) => this.pas.set(lista),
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
        this.carregando.set(true);
        this.loteService.obterLotePorId(ids[0]).subscribe({
          next: (lote) => {
            this.carregando.set(false);
            this.loteAtivo.set(lote);
            this.loteSomenteLeitura.set(false);
            this.abrirModalIncluir();
          },
        });
        break;

      case 'alterar':
      case 'visualizar':
        this.carregando.set(true);
        this.loteService.obterLotePorId(ids[0]).subscribe({
          next: (lote) => {
            this.carregando.set(false);
            this.loteAtivo.set(lote);
            this.loteSomenteLeitura.set(acao === 'visualizar');
          },
        });
        break;
    }
  }

  voltarParaConsulta(): void {
    this.loteAtivo.set(null);
    this.fecharModal();
    if (this.pesquisaRealizada()) {
      this.buscarLotes();
    }
  }

  abrirModalIncluir(): void {
    this.modoModal.set('incluir');
    this.lancamentoEmEdicao.set(null);
    this.contaEncontrada.set(null);
    this.erroConta.set(null);
    this.modalAberto.set(true);
  }

  abrirModalAlterar(lancamento: Lancamento): void {
    this.modoModal.set('alterar');
    this.lancamentoEmEdicao.set(lancamento);
    this.contaEncontrada.set({
      numero: lancamento.contaCorrente,
      titular: lancamento.nomeTitular,
      agencia: '0001',
      ativa: true,
    });
    this.erroConta.set(null);
    this.modalAberto.set(true);
  }

  abrirModalVisualizar(lancamento: Lancamento): void {
    this.modoModal.set('visualizar');
    this.lancamentoEmEdicao.set(lancamento);
    this.contaEncontrada.set({
      numero: lancamento.contaCorrente,
      titular: lancamento.nomeTitular,
      agencia: '0001',
      ativa: true,
    });
    this.erroConta.set(null);
    this.modalAberto.set(true);
  }

  fecharModal(): void {
    this.modalAberto.set(false);
    this.pesquisaEventoAberto.set(false);
    this.lancamentoEmEdicao.set(null);
    this.contaEncontrada.set(null);
    this.eventoSelecionado.set(null);
    this.erroConta.set(null);
  }

  abrirPesquisaEvento(): void {
    this.pesquisaEventoAberto.set(true);
    this.pesquisarEventos({ campo: 'id', valor: '', page: 1 });
  }

  pesquisarEventos(filtro: FiltroPesquisaEvento): void {
    this.eventosCarregando.set(true);
    this.dominioService
      .pesquisarEventos(filtro.campo, filtro.valor, {
        page: filtro.page,
        pageSize: 5,
      })
      .subscribe({
        next: (res) => {
          this.eventosLista.set(res.items);
          this.eventosPagina.set(res.page);
          this.eventosTotalPages.set(res.totalPages);
          this.eventosCarregando.set(false);
        },
      });
  }

  selecionarEvento(evento: EventoContabil): void {
    this.eventoSelecionado.set(evento);
    this.pesquisaEventoAberto.set(false);
  }

  buscarContaCorrente(numero: string): void {
    this.buscandoConta.set(true);
    this.erroConta.set(null);
    this.contaEncontrada.set(null);

    this.dominioService.buscarContaCorrente(numero).subscribe({
      next: (conta) => {
        this.contaEncontrada.set(conta);
        this.buscandoConta.set(false);
      },
      error: (err: Error) => {
        this.erroConta.set(err.message);
        this.buscandoConta.set(false);
      },
    });
  }

  salvarLancamento(evento: ConfirmacaoLancamentoEvento): void {
    const lote = this.loteAtivo();
    if (!lote) {
      return;
    }

    this.salvandoLancamento.set(true);
    const emEdicao = this.lancamentoEmEdicao();

    const operacao$ =
      this.modoModal() === 'alterar' && emEdicao
        ? this.loteService.atualizarLancamento(lote.id, emEdicao.id, evento.payload)
        : this.loteService.adicionarLancamento(lote.id, evento.payload);

    operacao$.subscribe({
      next: () => {
        this.salvandoLancamento.set(false);
        if (!evento.manterDados) {
          this.fecharModal();
        }
        this.recarregarLoteAtivo(lote.id);
        this.feedback.set(
          this.modoModal() === 'alterar'
            ? 'Lançamento atualizado com sucesso.'
            : evento.manterDados
              ? 'Lançamento incluído! Dados mantidos na tela para nova inclusão.'
              : 'Lançamento incluído no lote com sucesso.'
        );
      },
    });
  }

  duplicarLancamento(lancamento: Lancamento): void {
    const lote = this.loteAtivo();
    if (!lote) {
      return;
    }

    this.carregando.set(true);
    this.loteService.duplicarLancamento(lote.id, lancamento.id).subscribe({
      next: () => {
        this.carregando.set(false);
        this.recarregarLoteAtivo(lote.id);
        this.feedback.set(`Lançamento #${lancamento.id} duplicado com sucesso.`);
      },
    });
  }

  excluirLancamento(lancamento: Lancamento): void {
    const lote = this.loteAtivo();
    if (!lote) {
      return;
    }

    this.carregando.set(true);
    this.loteService.excluirLancamento(lote.id, lancamento.id).subscribe({
      next: () => {
        this.carregando.set(false);
        this.recarregarLoteAtivo(lote.id);
        this.feedback.set(`Lançamento #${lancamento.id} excluído com sucesso.`);
      },
    });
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

  private recarregarLoteAtivo(loteId: number): void {
    this.loteService.obterLotePorId(loteId).subscribe({
      next: (loteAtualizado) => this.loteAtivo.set(loteAtualizado),
    });
  }
}
