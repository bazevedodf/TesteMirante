import { Lancamento } from './Lancamento';

export type SituacaoLote = 'Aberto' | 'Enviado' | 'Confirmado';

export interface Lote {
  id: number;
  nrLoteCco: string;
  instituicaoResp: string;
  instituicao: string;
  dataEntrada: string; // ISO YYYY-MM-DD
  valor: number;
  quantLancamentos: number;
  usuarioRegistro: string;
  usuarioAprovacao?: string;
  situacao: SituacaoLote;
  dataHoraSituacao: string; // ISO YYYY-MM-DDTHH:mm:ss
  justificativa?: string;
  lancamentos: Lancamento[];
}

export interface FiltroLote {
  instituicaoResp?: string;
  instituicao?: string;
  situacao?: SituacaoLote | 'TODAS';
  idLoteDe?: number | null;
  idLoteAte?: number | null;
  valorDe?: number | null;
  valorAte?: number | null;
  dataEntradaDe?: string | null;
  dataEntradaAte?: string | null;
}

