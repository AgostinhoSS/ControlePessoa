import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'timeShort',
    pure: false,
    standalone: true,
})
export class TimeShortPipe implements PipeTransform {
    transform(tempoConsulta: string): string {
        // Converte o tempoConsulta para um objeto de Date
        const data = new Date(`1970-01-01T${tempoConsulta}Z`);

        // Extrai as horas e os minutos
        const horas = data.getUTCHours().toString().padStart(2, '0');
        const minutos = data.getUTCMinutes().toString().padStart(2, '0');

        // Retorna o tempo no formato hh:mm
        return `${horas}:${minutos}`;
    }
}