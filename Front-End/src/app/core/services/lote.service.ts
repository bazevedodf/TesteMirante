import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { LOTES_MOCK } from '../mocks/dados-contabeis.mock';
import {
  FiltroLote,
  Lancamento,
  LancamentoFormPayload,
  Lote,
  PaginacaoRequest,
  PaginacaoResponse,
  SituacaoLote,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class LoteService {
  private readonly apiDelayMs = 250;
  private lotes: Lote[] = structuredClone(LOTES_MOCK);

  /** Pesquisa lotes aplicando filtros e paginação em memória. */
  pesquisarLotes(
    filtro: FiltroLote,
    paginacao: PaginacaoRequest,
    simularErro = false
  ): Observable<PaginacaoResponse<Lote>> {
    if (simularErro) {
      return throwError(
        () => new Error('Erro simulado ao consultar lotes contábeis. Tente novamente.')
      ).pipe(delay(this.apiDelayMs));
    }

    const filtrados = this.aplicarFiltros(this.lotes, filtro);
    const totalItems = filtrados.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / paginacao.pageSize));
    const page = Math.min(Math.max(1, paginacao.page), totalPages);
    const start = (page - 1) * paginacao.pageSize;
    const items = filtrados
      .slice(start, start + paginacao.pageSize)
      .map((l) => structuredClone(l));

    return of({
      items,
      totalItems,
      page,
      pageSize: paginacao.pageSize,
      totalPages,
    }).pipe(delay(this.apiDelayMs));
  }

  /** Retorna um lote específico pelo ID. */
  obterLotePorId(id: number): Observable<Lote> {
    const lote = this.lotes.find((item) => item.id === id);
    if (!lote) {
      return throwError(() => new Error(`Lote #${id} não encontrado.`));
    }
    return of(structuredClone(lote)).pipe(delay(this.apiDelayMs));
  }

  /** Cria um novo lote em memória com situação inicial Aberto. */
  criarLote(
    instituicaoResp = '0001 - SICOOB',
    instituicao = '0002 - SICOOB CENTRAL'
  ): Observable<Lote> {
    const proximoId =
      this.lotes.length > 0
        ? Math.max(...this.lotes.map((l) => l.id)) + 1
        : 1;
    const agora = this.agoraIsoLocal();
    const novoLote: Lote = {
      id: proximoId,
      nrLoteCco: String(9073 + proximoId),
      instituicaoResp,
      instituicao,
      dataEntrada: agora.slice(0, 10),
      valor: 0,
      quantLancamentos: 0,
      usuarioRegistro: 'gearqc0300_00',
      situacao: 'Aberto',
      dataHoraSituacao: agora,
      lancamentos: [],
    };

    this.lotes = [novoLote, ...this.lotes];
    return of(structuredClone(novoLote)).pipe(delay(this.apiDelayMs));
  }

  /** Exclui os lotes cujos IDs foram selecionados. */
  excluirLotes(ids: number[]): Observable<void> {
    const idSet = new Set(ids);
    this.lotes = this.lotes.filter((lote) => !idSet.has(lote.id));
    return of(undefined).pipe(delay(this.apiDelayMs));
  }

  /** Atualiza a situação dos lotes selecionados para Enviado. */
  enviarLotes(ids: number[]): Observable<Lote[]> {
    return this.atualizarSituacaoLotes(ids, 'Enviado');
  }

  /** Atualiza a situação dos lotes selecionados para Confirmado. */
  confirmarLotes(ids: number[]): Observable<Lote[]> {
    return this.atualizarSituacaoLotes(ids, 'Confirmado', 'supcontabil_01');
  }

  /** Inclui um novo lançamento no lote e recalcula seus totais. */
  adicionarLancamento(
    loteId: number,
    payload: LancamentoFormPayload
  ): Observable<Lancamento> {
    const lote = this.lotes.find((l) => l.id === loteId);
    if (!lote) {
      return throwError(() => new Error(`Lote #${loteId} não encontrado.`));
    }

    const todosIds = this.lotes.flatMap((l) => l.lancamentos.map((x) => x.id));
    const proximoLancamentoId =
      todosIds.length > 0 ? Math.max(...todosIds) + 1 : 101;

    const novoLancamento: Lancamento = {
      id: proximoLancamentoId,
      loteId,
      pa: payload.pa,
      contaCorrente: payload.contaCorrente.trim(),
      nomeTitular: payload.nomeTitular,
      valor: Number(payload.valor),
      historico: payload.historico,
      estorno: payload.estorno,
      documento: payload.documento.trim(),
      descricao: payload.descricao?.trim() || undefined,
      situacao: 'Pendente',
      situacaoDocumentoCsc: 'Aguardando Processamento CCO',
      idEvento: payload.idEvento ?? null,
      descricaoEvento: payload.descricaoEvento,
      complHistorico: payload.complHistorico?.trim() || undefined,
      idDocCsc: payload.idDocCsc?.trim() || undefined,
      anexos: payload.anexos ? structuredClone(payload.anexos) : [],
    };

    lote.lancamentos = [...lote.lancamentos, novoLancamento];
    this.recalcularLote(lote);

    return of(structuredClone(novoLancamento)).pipe(delay(this.apiDelayMs));
  }

  /** Atualiza um lançamento existente no lote e recalcula os totais. */
  atualizarLancamento(
    loteId: number,
    lancamentoId: number,
    payload: LancamentoFormPayload
  ): Observable<Lancamento> {
    const lote = this.lotes.find((l) => l.id === loteId);
    if (!lote) {
      return throwError(() => new Error(`Lote #${loteId} não encontrado.`));
    }

    const index = lote.lancamentos.findIndex((item) => item.id === lancamentoId);
    if (index === -1) {
      return throwError(
        () => new Error(`Lançamento #${lancamentoId} não encontrado.`)
      );
    }

    const atualizado: Lancamento = {
      ...lote.lancamentos[index],
      pa: payload.pa,
      contaCorrente: payload.contaCorrente.trim(),
      nomeTitular: payload.nomeTitular,
      valor: Number(payload.valor),
      historico: payload.historico,
      estorno: payload.estorno,
      documento: payload.documento.trim(),
      descricao: payload.descricao?.trim() || undefined,
      idEvento: payload.idEvento ?? null,
      descricaoEvento: payload.descricaoEvento,
      complHistorico: payload.complHistorico?.trim() || undefined,
      idDocCsc: payload.idDocCsc?.trim() || undefined,
      anexos: payload.anexos ? structuredClone(payload.anexos) : [],
    };

    lote.lancamentos = lote.lancamentos.map((item, i) =>
      i === index ? atualizado : item
    );
    this.recalcularLote(lote);

    return of(structuredClone(atualizado)).pipe(delay(this.apiDelayMs));
  }

  /** Exclui um lançamento do lote e recalcula quantidade e valor total. */
  excluirLancamento(loteId: number, lancamentoId: number): Observable<void> {
    const lote = this.lotes.find((l) => l.id === loteId);
    if (!lote) {
      return throwError(() => new Error(`Lote #${loteId} não encontrado.`));
    }

    lote.lancamentos = lote.lancamentos.filter(
      (item) => item.id !== lancamentoId
    );
    this.recalcularLote(lote);

    return of(undefined).pipe(delay(this.apiDelayMs));
  }

  /** Duplica um lançamento existente dentro do mesmo lote. */
  duplicarLancamento(
    loteId: number,
    lancamentoId: number
  ): Observable<Lancamento> {
    const lote = this.lotes.find((l) => l.id === loteId);
    if (!lote) {
      return throwError(() => new Error(`Lote #${loteId} não encontrado.`));
    }

    const origem = lote.lancamentos.find((item) => item.id === lancamentoId);
    if (!origem) {
      return throwError(
        () => new Error(`Lançamento #${lancamentoId} não encontrado.`)
      );
    }

    return this.adicionarLancamento(loteId, {
      pa: origem.pa,
      contaCorrente: origem.contaCorrente,
      nomeTitular: origem.nomeTitular,
      valor: origem.valor,
      historico: origem.historico,
      estorno: origem.estorno,
      documento: `${origem.documento}-COPIA`,
      descricao: origem.descricao,
    });
  }

  private atualizarSituacaoLotes(
    ids: number[],
    situacao: SituacaoLote,
    usuarioAprovacao?: string
  ): Observable<Lote[]> {
    const idSet = new Set(ids);
    const agora = this.agoraIsoLocal();
    const atualizados: Lote[] = [];

    this.lotes = this.lotes.map((lote) => {
      if (!idSet.has(lote.id)) {
        return lote;
      }
      const alterado: Lote = {
        ...lote,
        situacao,
        dataHoraSituacao: agora,
        usuarioAprovacao: usuarioAprovacao ?? lote.usuarioAprovacao,
      };
      atualizados.push(structuredClone(alterado));
      return alterado;
    });

    return of(atualizados).pipe(delay(this.apiDelayMs));
  }

  private aplicarFiltros(lista: Lote[], filtro: FiltroLote): Lote[] {
    return lista.filter((lote) => {
      if (
        filtro.instituicaoResp &&
        !lote.instituicaoResp
          .toLowerCase()
          .includes(filtro.instituicaoResp.trim().toLowerCase())
      ) {
        return false;
      }

      if (
        filtro.instituicao &&
        !lote.instituicao
          .toLowerCase()
          .includes(filtro.instituicao.trim().toLowerCase())
      ) {
        return false;
      }

      if (
        filtro.situacao &&
        filtro.situacao !== 'TODAS' &&
        lote.situacao !== filtro.situacao
      ) {
        return false;
      }

      if (filtro.idLoteDe != null && lote.id < filtro.idLoteDe) {
        return false;
      }

      if (filtro.idLoteAte != null && lote.id > filtro.idLoteAte) {
        return false;
      }

      if (filtro.valorDe != null && lote.valor < filtro.valorDe) {
        return false;
      }

      if (filtro.valorAte != null && lote.valor > filtro.valorAte) {
        return false;
      }

      if (
        filtro.dataEntradaDe &&
        lote.dataEntrada < filtro.dataEntradaDe
      ) {
        return false;
      }

      if (
        filtro.dataEntradaAte &&
        lote.dataEntrada > filtro.dataEntradaAte
      ) {
        return false;
      }

      return true;
    });
  }

  private recalcularLote(lote: Lote): void {
    lote.quantLancamentos = lote.lancamentos.length;
    lote.valor = Number(
      lote.lancamentos.reduce((acc, item) => acc + item.valor, 0).toFixed(2)
    );
    lote.dataHoraSituacao = this.agoraIsoLocal();
  }

  private agoraIsoLocal(): string {
    const agora = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return (
      `${agora.getFullYear()}-${pad(agora.getMonth() + 1)}-${pad(agora.getDate())}` +
      `T${pad(agora.getHours())}:${pad(agora.getMinutes())}:${pad(agora.getSeconds())}`
    );
  }
}

