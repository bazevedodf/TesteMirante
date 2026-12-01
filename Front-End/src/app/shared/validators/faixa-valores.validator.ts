import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export type TipoFaixa = 'numero' | 'data';

/**
 * Valida se a string ISO (YYYY-MM-DD) representa uma data real de calendário
 * com ano de 4 dígitos entre 1900 e 2100.
 */
export function dataValidaValidator(
  anoMin = 1900,
  anoMax = 2100
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;
    if (valor === null || valor === undefined || valor === '') {
      return null;
    }

    const texto = String(valor).trim();
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
    if (!match) {
      return { dataInvalida: true };
    }

    const ano = Number(match[1]);
    const mes = Number(match[2]);
    const dia = Number(match[3]);

    if (ano < anoMin || ano > anoMax || mes < 1 || mes > 12 || dia < 1 || dia > 31) {
      return { dataInvalida: true };
    }

    const data = new Date(ano, mes - 1, dia);
    const dataReal =
      data.getFullYear() === ano &&
      data.getMonth() === mes - 1 &&
      data.getDate() === dia;

    return dataReal ? null : { dataInvalida: true };
  };
}

/**
 * Validador de grupo para garantir que o valor/data inicial ("De")
 * não seja maior que o valor/data final ("Até").
 */
export function faixaDeAteValidator(
  campoDe: string,
  campoAte: string,
  tipo: TipoFaixa = 'numero'
): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const ctrlDe = group.get(campoDe);
    const ctrlAte = group.get(campoAte);
    const valorDe = ctrlDe?.value;
    const valorAte = ctrlAte?.value;

    if (
      valorDe === null ||
      valorDe === undefined ||
      valorDe === '' ||
      valorAte === null ||
      valorAte === undefined ||
      valorAte === ''
    ) {
      return null;
    }

    if (tipo === 'data' && (ctrlDe?.errors?.['dataInvalida'] || ctrlAte?.errors?.['dataInvalida'])) {
      return null;
    }

    const invalido =
      tipo === 'data'
        ? String(valorDe) > String(valorAte)
        : Number(valorDe) > Number(valorAte);

    return invalido
      ? {
          faixaInvalida: {
            campoDe,
            campoAte,
          },
        }
      : null;
  };
}
