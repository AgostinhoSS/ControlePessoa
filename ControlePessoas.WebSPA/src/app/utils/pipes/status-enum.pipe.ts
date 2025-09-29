import { Pipe, PipeTransform } from '@angular/core';
import { StatusPlanoEnum } from 'app/models/eNums/StatusPlano.enum';

@Pipe({
  name: 'statusPlanoPipe'
})
export class StatusEnumPipe implements PipeTransform {
  transform(value: any, statusList: StatusPlanoEnum[]): string {
    let status = statusList.find(s => s.valor == value);
    return status ? status.nome : 'Desconhecido';
  }
}
