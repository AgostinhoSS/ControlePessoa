import { BaseEntity } from "./BaseEntity";
import { Usuario } from "./Usuario";

export class Pessoa extends BaseEntity {
    PES_NOME: string;
    PES_CPF: string;
    PES_NASCIMENTO: Date;
    PES_EMAIL: string;
    PES_CEP: string;
}