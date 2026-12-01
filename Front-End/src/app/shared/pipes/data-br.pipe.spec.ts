import { DataBrPipe } from './data-br.pipe';

describe('DataBrPipe', () => {
  const pipe = new DataBrPipe();

  it('deve formatar data ISO YYYY-MM-DD para DD/MM/YYYY', () => {
    expect(pipe.transform('2026-04-26')).toBe('26/04/2026');
  });

  it('deve formatar data e hora ISO para DD/MM/YYYY, HH:mm:ss', () => {
    expect(pipe.transform('2026-04-27T12:35:11')).toBe('27/04/2026, 12:35:11');
  });

  it('deve retornar traço quando vazio', () => {
    expect(pipe.transform(null)).toBe('—');
    expect(pipe.transform('')).toBe('—');
  });
});

