
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, ReplaySubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Usuario } from 'app/models/entities/Usuario';
import { environment } from 'environments/environment';
import { PaginatedResponse } from 'app/models/DTOs/PaginatedResponse';
import { ApiResponse } from 'app/models/DTOs/ApiResponse';
import { apiViaCep } from 'app/models/DTOs/apiViaCep';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class UsuarioService {

    private _usuario: ReplaySubject<Usuario> = new ReplaySubject<Usuario>(1);

    /**
     * Constructor
     */
    constructor(private _httpClient: HttpClient) {
        this._usuario.next(null);
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Accessors
    // -----------------------------------------------------------------------------------------------------

    /**
     * Setter & getter for user
     *
     * @param value
     */
    set usuario(value: Usuario) {
        this._usuario.next(value);
    }
    get usuario$(): Observable<Usuario> {
        return this._usuario.asObservable();
    }

    
    usuarioLogado: Usuario;
}
