import { Pipe, PipeTransform } from '@angular/core';
import { DateTime } from 'luxon';

@Pipe({
  name: 'dataToIdade',
  pure: false,
  standalone: true,
})
export class DataToIdadePipe implements PipeTransform {
  transform(data: Date): number {
    const hoje = new Date();
    const dataNascimento = new Date(data);
    const diff = Math.abs(hoje.getTime() - dataNascimento.getTime());
    const idade = Math.floor(diff / (1000 * 3600 * 24 * 365.25));

    return idade;
  }
}
