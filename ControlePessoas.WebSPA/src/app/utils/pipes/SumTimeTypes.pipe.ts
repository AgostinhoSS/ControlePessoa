import { Pipe, PipeTransform } from "@angular/core";
import { RegistroHora } from "app/models/entities/RegistroHora";
import { RegistroHoraPausa } from "app/models/entities/RegistroHoraPausa";
// #region  SOMA DE APONTAMENTOS
@Pipe({
  name: 'sumTimeApontamentos',
  pure: false,
  standalone: true,
})
export class SumTimeApontamentoPipe implements PipeTransform {
  transform(registros: RegistroHora[]): string {
    let totalMinutos = 0;
    registros.forEach(registro => { totalMinutos += this.convertToMinutes(registro.REG_HORASTRABALHADAS); });

    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;

    return `${horas}h e ${minutos.toString().padStart(2, '0')}min`;
  }

  private convertToMinutes(tempo: string): number {
    const [horas, minutos] = tempo.split(':').map(Number);
    return horas * 60 + minutos;
  }

  private calculateDuration(hrInicio: string, hrFim: string): number {
    const inicio = this.convertToMinutes(hrInicio);
    const fim = this.convertToMinutes(hrFim);
    return fim - inicio;
  }
}
// #endregion 
// #region SOMA DE PAUSAS
@Pipe({
  name: 'sumTimePausas',
  pure: false,
  standalone: true,
})
export class SumTimePausasPipe implements PipeTransform {
  transform(registros: RegistroHoraPausa[]): string {
    let totalMinutos = 0;
    registros.forEach(registro => { totalMinutos += this.calculateDuration(registro.RHP_HRINICIO, registro.RHP_HRFIM);; });
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    return `${horas}h e ${minutos.toString().padStart(2, '0')}min`;
  }

  private convertToMinutes(tempo: string): number {
    const [horas, minutos] = tempo.split(':').map(Number);
    return horas * 60 + minutos;
  }

  private calculateDuration(hrInicio: string, hrFim: string): number {
    const inicio = this.convertToMinutes(hrInicio);
    const fim = this.convertToMinutes(hrFim);
    return fim - inicio;
  }
}
// #endregion

// #region apontamentos - pausas
@Pipe({
  name: 'sumTotalTime',
  pure: false,
  standalone: true,
})
export class SumTimeTotalPipe implements PipeTransform {
  transform(registros: RegistroHora[] | null, pausas: RegistroHoraPausa[] | null): string {
    if (!registros || !pausas) return '0h 00min';

    let totalMinutos = 0;

    if (registros) {
      registros.forEach(registro => {
        if (registro && registro.REG_HORASTRABALHADAS) {
          totalMinutos += this.convertToMinutes(registro.REG_HORASTRABALHADAS);
        }
      });
    }

    if (pausas) {
      pausas.forEach(pausa => {
        if (pausa && pausa.RHP_HRINICIO && pausa.RHP_HRFIM) {
          totalMinutos -= this.calculateDuration(pausa.RHP_HRINICIO, pausa.RHP_HRFIM);
        }
      });
    }

    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    return `${horas}h e ${minutos.toString().padStart(2, '0')}min`;
  }

  private convertToMinutes(tempo: string): number {
    const [horas, minutos] = tempo.split(':').map(Number);
    return horas * 60 + minutos;
  }

  private calculateDuration(hrInicio: string, hrFim: string): number {
    const inicio = this.convertToMinutes(hrInicio);
    const fim = this.convertToMinutes(hrFim);
    return fim - inicio;
  }
}
// #endregion