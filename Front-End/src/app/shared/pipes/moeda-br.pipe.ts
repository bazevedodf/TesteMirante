import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'moedaBr',
})
export class MoedaBrPipe implements PipeTransform {
  transform(valor: number | null | undefined, comSimbolo = false): string {
    if (valor === null || valor === undefined || Number.isNaN(valor)) {
      return comSimbolo ? 'R$ 0,00' : '0,00';
    }

    const formatado = valor.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    return comSimbolo ? `R$ ${formatado}` : formatado;
  }
}

