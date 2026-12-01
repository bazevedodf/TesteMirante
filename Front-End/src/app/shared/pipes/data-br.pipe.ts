import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dataBr',
})
export class DataBrPipe implements PipeTransform {
  transform(valor: string | null | undefined): string {
    if (!valor) {
      return '—';
    }

    const matchDataHora = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/.exec(
      valor
    );
    if (matchDataHora) {
      const [, ano, mes, dia, hora, min, seg] = matchDataHora;
      return `${dia}/${mes}/${ano}, ${hora}:${min}:${seg}`;
    }

    const matchData = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
    if (matchData) {
      const [, ano, mes, dia] = matchData;
      return `${dia}/${mes}/${ano}`;
    }

    return valor;
  }
}

