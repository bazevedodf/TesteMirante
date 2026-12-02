export type SituacaoLancamento = 'Pendente' | 'Processado' | 'Erro';

export type CampoBuscaEvento = 'id' | 'codigo' | 'descricao';

export interface EventoContabil {
  id: number;
  codigo: string;
  descricao: string;
  dtInicio: string; // ISO YYYY-MM-DD
  dtFim?: string;
}

export interface AnexoLancamento {
  id: number;
  nomeReduzido: string;
  descricao: string;
  dataInclusao: string; // DD/MM/YYYY HH:mm
  idUsuario: string;
}

export interface Lancamento {
  id: number;
  loteId: number;
  pa: string;
  contaCorrente: string;
  nomeTitular: string;
  valor: number;
  historico: string;
  estorno: boolean;
  documento: string;
  descricao?: string;
  situacao: SituacaoLancamento;
  situacaoDocumentoCsc: string;
  idEvento?: number | null;
  descricaoEvento?: string;
  complHistorico?: string;
  idDocCsc?: string;
  anexos?: AnexoLancamento[];
  retornoProc?: string;
}

export interface LancamentoFormPayload {
  contaCorrente: string;
  nomeTitular: string;
  valor: number;
  historico: string;
  estorno: boolean;
  documento: string;
  descricao?: string;
  pa: string;
  idEvento?: number | null;
  descricaoEvento?: string;
  complHistorico?: string;
  idDocCsc?: string;
  anexos?: AnexoLancamento[];
}
