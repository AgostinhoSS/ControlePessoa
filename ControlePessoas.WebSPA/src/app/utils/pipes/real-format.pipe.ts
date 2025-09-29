import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'FormatBRL',
  pure      : false,
  standalone: true,
})
export class RealFormatPipe implements PipeTransform {

  transform(valor: number): string {
    if (isNaN(valor)) {
      return '';
    }
    const valorEmReal = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
    return valorEmReal;
  }

}
