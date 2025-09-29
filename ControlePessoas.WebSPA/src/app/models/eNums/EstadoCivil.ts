export enum EstadoCivilEnum {
    Solteiro = 0,
    Casado = 1,
    Separado = 1,
    Divorciado = 1,
    Viuvo = 1,
}

export interface EstadoCivilEnumValues {
    nome: string,
    valor: EstadoCivilEnum
}

export class EstadoCivilEnumUtils {
    static Values: EstadoCivilEnumValues[] = [
        {
            nome: "Solteiro",
            valor: EstadoCivilEnum.Solteiro
        },
        {
            nome: "Casado",
            valor: EstadoCivilEnum.Casado
        },
        {
            nome: "Separado",
            valor: EstadoCivilEnum.Separado
        },
        {
            nome: "Divorciado",
            valor: EstadoCivilEnum.Divorciado
        },
        {
            nome: "Viuvo",
            valor: EstadoCivilEnum.Viuvo
        }
    ]
}