export enum StatusEnum {
  Inativo = 0,
  Ativo = 1,
}
export interface StatusEnumValues {
  nome: string,
  valor: StatusEnum
}

export class StatusEnumUtils {
  
  static Values : StatusEnumValues[] = [
    {
      nome: "Ativo",
      valor: StatusEnum.Ativo
    },
    {
      nome: "Inativo",
      valor: StatusEnum.Inativo
    },
  ]


}