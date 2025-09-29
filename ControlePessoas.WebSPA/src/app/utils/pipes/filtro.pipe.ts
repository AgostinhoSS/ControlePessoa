// import { Pipe, PipeTransform } from '@angular/core';
// import { ReportResumidoPorCFOP } from 'app/models/ReportApuracao';

// @Pipe({
//   name: 'filtroDevolucao',
//   pure      : false,
//   standalone: true,
// })
// export class FiltroDevolucao implements PipeTransform {
//   transform(items: ReportResumidoPorCFOP[], getDevolucao : boolean): ReportResumidoPorCFOP[] {
//     // Converte o tempoConsulta para um objeto de Date
//     if (!items) {
//         return items;
//       }
  
//       return items.filter(item => item.Devolucao == getDevolucao);
//   }
// }