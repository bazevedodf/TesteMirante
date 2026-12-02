import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import {
  CONTAS_CORRENTES_MOCK,
  EVENTOS_CONTABEIS_MOCK,
  HISTORICOS_MOCK,
  INSTITUICOES_MOCK,
  PAS_MOCK,
} from '../mocks/dados-contabeis.mock';
import {
  CampoBuscaEvento,
  ContaCorrente,
  EventoContabil,
  HistoricoOption,
  InstituicaoOption,
  PaOption,
  PaginacaoRequest,
  PaginacaoResponse,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class DominioService {
  private readonly apiDelayMs = 200;

  /** Retorna as instituições disponíveis para filtro. */
  listarInstituicoes(): Observable<InstituicaoOption[]> {
    return of([...INSTITUICOES_MOCK]).pipe(delay(this.apiDelayMs));
  }

  /** Retorna os históricos contábeis disponíveis para lançamento. */
  listarHistoricos(): Observable<HistoricoOption[]> {
    return of([...HISTORICOS_MOCK]).pipe(delay(this.apiDelayMs));
  }

  /** Retorna os Pontos de Atendimento (PAs) disponíveis para Documento CSC. */
  listarPas(): Observable<PaOption[]> {
    return of([...PAS_MOCK]).pipe(delay(this.apiDelayMs));
  }

  /**
   * Busca uma conta corrente ativa pelo número informado.
   * Retorna erro simulado quando a conta não existe ou está encerrada.
   */
  buscarContaCorrente(numero: string): Observable<ContaCorrente> {
    const termo = numero.trim();
    const conta = CONTAS_CORRENTES_MOCK.find((c) => c.numero === termo);

    if (!conta) {
      return throwError(
        () => new Error(`Conta corrente "${termo}" não encontrada.`)
      );
    }

    if (!conta.ativa) {
      return throwError(
        () => new Error(`A conta corrente "${termo}" encontra-se encerrada.`)
      );
    }

    return of({ ...conta }).pipe(delay(this.apiDelayMs));
  }

  /** Pesquisa eventos contábeis por ID, Código ou Descrição com paginação. */
  pesquisarEventos(
    campo: CampoBuscaEvento,
    valor: string,
    paginacao: PaginacaoRequest = { page: 1, pageSize: 5 }
  ): Observable<PaginacaoResponse<EventoContabil>> {
    const termo = valor.trim().toLowerCase();
    const filtrados = !termo
      ? [...EVENTOS_CONTABEIS_MOCK]
      : EVENTOS_CONTABEIS_MOCK.filter((ev) => {
          if (campo === 'id') {
            return String(ev.id) === termo;
          }
          if (campo === 'codigo') {
            return ev.codigo.toLowerCase().includes(termo);
          }
          return ev.descricao.toLowerCase().includes(termo);
        });

    const totalItems = filtrados.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / paginacao.pageSize));
    const page = Math.min(Math.max(1, paginacao.page), totalPages);
    const start = (page - 1) * paginacao.pageSize;

    return of({
      items: filtrados.slice(start, start + paginacao.pageSize).map((e) => ({ ...e })),
      totalItems,
      page,
      pageSize: paginacao.pageSize,
      totalPages,
    }).pipe(delay(this.apiDelayMs));
  }

  /** Busca um evento contábil exato pelo ID. */
  obterEventoPorId(id: number): Observable<EventoContabil> {
    const evento = EVENTOS_CONTABEIS_MOCK.find((e) => e.id === id);
    if (!evento) {
      return throwError(() => new Error(`Evento #${id} não encontrado.`));
    }
    return of({ ...evento }).pipe(delay(this.apiDelayMs));
  }
}
