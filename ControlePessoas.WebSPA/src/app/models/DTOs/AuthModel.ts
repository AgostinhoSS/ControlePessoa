import { Usuario } from 'app/models/entities/Usuario';
import { List } from "lodash";

export class AuthModel {
    accessToken : string;
    User: Usuario;
    // Filiais?: Filial[] ;
}

export interface Filial {
    Id: string;
    FIL_RAZAO: string;
    FIL_FANTASIA: string;
    FIL_CGC: string;
    FIL_TELEFONE: string;
    FIL_EMAIL: string;
    FIL_STATUS: string;
}

export class ResetPasswordModel {
    Password: string;
    ConfirmPassword: string;
    Id: string;
    Token: string;
}
