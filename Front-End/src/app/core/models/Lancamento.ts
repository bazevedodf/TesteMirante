export type SituacaoLancamento = 'Pendente' | 'Processado' | 'Erro';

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
}

