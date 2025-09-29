import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tempoConsulta',
  pure      : false,
  standalone: true,
})
export class TempoConsultaPipe implements PipeTransform {
  transform(tempoConsulta: string): string {
    // Converte o tempoConsulta para um objeto de Date
    const data = new Date(`1970-01-01T${tempoConsulta}Z`);

    // Calcula os minutos totais
    const minutosTotais = data.getUTCHours() * 60 + data.getUTCMinutes();

    return minutosTotais.toString();
  }
}
