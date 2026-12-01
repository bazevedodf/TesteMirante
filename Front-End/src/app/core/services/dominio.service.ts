import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import {
  CONTAS_CORRENTES_MOCK,
  HISTORICOS_MOCK,
  INSTITUICOES_MOCK,
  PAS_MOCK,
} from '../mocks/dados-contabeis.mock';
import {
  ContaCorrente,
  HistoricoOption,
  InstituicaoOption,
  PaOption,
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
}

