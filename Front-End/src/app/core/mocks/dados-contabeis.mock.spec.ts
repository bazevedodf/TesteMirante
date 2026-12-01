import {
  CONTAS_CORRENTES_MOCK,
  HISTORICOS_MOCK,
  INSTITUICOES_MOCK,
  LOTES_MOCK,
  PAS_MOCK,
} from './dados-contabeis.mock';

describe('Dados Contábeis Mock', () => {
  it('deve possuir catálogos preenchidos para instituições, históricos e PAs', () => {
    expect(INSTITUICOES_MOCK.length).toBeGreaterThanOrEqual(2);
    expect(HISTORICOS_MOCK.length).toBeGreaterThanOrEqual(3);
    expect(PAS_MOCK.length).toBeGreaterThanOrEqual(2);
  });

  it('deve conter a conta corrente 44444 da Ana Paula Costa ativa', () => {
    const conta = CONTAS_CORRENTES_MOCK.find((c) => c.numero === '44444');
    expect(conta).toBeDefined();
    expect(conta?.titular).toBe('Ana Paula Costa');
    expect(conta?.ativa).toBeTrue();
  });

  it('deve manter IDs únicos nos lotes e consistência entre quantidade, valor e lançamentos', () => {
    const ids = new Set<number>();

    for (const lote of LOTES_MOCK) {
      expect(ids.has(lote.id)).toBeFalse();
      ids.add(lote.id);

      expect(lote.quantLancamentos).toBe(lote.lancamentos.length);

      const somaLancamentos = lote.lancamentos.reduce(
        (acc, item) => acc + item.valor,
        0
      );
      expect(lote.valor).toBeCloseTo(somaLancamentos, 2);

      for (const lancamento of lote.lancamentos) {
        expect(lancamento.loteId).toBe(lote.id);
        expect(lancamento.valor).toBeGreaterThan(0);
      }
    }
  });
});

