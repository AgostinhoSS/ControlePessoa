
import { DateTime } from "luxon";

export class Usuario {
    Id?: string;
    UserName?: string;
    Email?: string;
    FullName?: string;
    PasswordHash?: string;
    Avatar?: string;
    Status?: boolean;
    // Gender? : GeneroEnum;
    DataNascimento? : Date;
    Cpf : string;
    PhoneNumber?: string;
    CreatedAt?: Date;
    //PARA REDEFINICAO DE SENHA
    newPassword? : string;
    // Assinante?: Assinante;

}


export interface UsuarioPagination {
    length: number;
    size: number;
    page: number;
    lastPage: number;
    startIndex: number;
    endIndex: number;
}
