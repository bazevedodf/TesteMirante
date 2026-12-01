import { MoedaBrPipe } from './moeda-br.pipe';

describe('MoedaBrPipe', () => {
  const pipe = new MoedaBrPipe();

  it('deve formatar número em pt-BR sem símbolo por padrão', () => {
    expect(pipe.transform(1000)).toBe('1.000,00');
    expect(pipe.transform(2450.5)).toBe('2.450,50');
  });

  it('deve incluir R$ quando comSimbolo for true', () => {
    expect(pipe.transform(1000, true)).toBe('R$ 1.000,00');
  });

  it('deve tratar null ou undefined com segurança', () => {
    expect(pipe.transform(null)).toBe('0,00');
    expect(pipe.transform(undefined, true)).toBe('R$ 0,00');
  });
});

