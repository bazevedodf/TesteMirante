import { FormControl, FormGroup } from '@angular/forms';
import { dataValidaValidator, faixaDeAteValidator } from './faixa-valores.validator';

describe('Validadores de Faixa e Data', () => {
  describe('dataValidaValidator', () => {
    it('deve aceitar vazio ou data válida entre 1900 e 2100', () => {
      const ctrl = new FormControl<string | null>('', [dataValidaValidator()]);
      expect(ctrl.errors).toBeNull();

      ctrl.setValue('2026-04-26');
      expect(ctrl.errors).toBeNull();
    });

    it('deve rejeitar ano com mais de 4 dígitos ou fora da faixa', () => {
      const ctrl = new FormControl<string | null>('132131-03-12', [
        dataValidaValidator(),
      ]);
      expect(ctrl.errors).toEqual({ dataInvalida: true });

      ctrl.setValue('1850-01-01');
      expect(ctrl.errors).toEqual({ dataInvalida: true });
    });

    it('deve rejeitar datas inexistentes no calendário (ex.: 31/02)', () => {
      const ctrl = new FormControl<string | null>('2026-02-31', [
        dataValidaValidator(),
      ]);
      expect(ctrl.errors).toEqual({ dataInvalida: true });
    });
  });

  describe('faixaDeAteValidator', () => {
    it('deve retornar null quando apenas um dos campos da faixa estiver preenchido', () => {
      const form = new FormGroup(
        {
          idLoteDe: new FormControl<number | null>(10),
          idLoteAte: new FormControl<number | null>(null),
        },
        { validators: faixaDeAteValidator('idLoteDe', 'idLoteAte', 'numero') }
      );

      expect(form.errors).toBeNull();
    });

    it('deve retornar null quando De <= Até para números', () => {
      const form = new FormGroup(
        {
          valorDe: new FormControl<number | null>(100),
          valorAte: new FormControl<number | null>(500),
        },
        { validators: faixaDeAteValidator('valorDe', 'valorAte', 'numero') }
      );

      expect(form.errors).toBeNull();
    });

    it('deve retornar erro faixaInvalida quando De > Até para números', () => {
      const form = new FormGroup(
        {
          valorDe: new FormControl<number | null>(1000),
          valorAte: new FormControl<number | null>(500),
        },
        { validators: faixaDeAteValidator('valorDe', 'valorAte', 'numero') }
      );

      expect(form.errors).toEqual({
        faixaInvalida: { campoDe: 'valorDe', campoAte: 'valorAte' },
      });
    });

    it('deve retornar erro faixaInvalida quando data inicial for maior que data final', () => {
      const form = new FormGroup(
        {
          dataDe: new FormControl<string | null>('2026-05-10', [
            dataValidaValidator(),
          ]),
          dataAte: new FormControl<string | null>('2026-05-01', [
            dataValidaValidator(),
          ]),
        },
        { validators: faixaDeAteValidator('dataDe', 'dataAte', 'data') }
      );

      expect(form.errors).toEqual({
        faixaInvalida: { campoDe: 'dataDe', campoAte: 'dataAte' },
      });
    });
  });
});
