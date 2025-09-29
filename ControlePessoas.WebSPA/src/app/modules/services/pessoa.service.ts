import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsuarioService } from 'app/core/usuario/usuario.service';
import { Usuario } from 'app/models/entities/Usuario';

import { ApiResponse } from 'app/models/DTOs/ApiResponse';
import { PaginatedResponse } from 'app/models/DTOs/PaginatedResponse';
import { Pessoa } from 'app/models/entities/Pessoa';
import { environment } from 'environments/environment';
import { Observable } from 'rxjs';
import { apiViaCep } from 'app/models/DTOs/apiViaCep';

@Injectable({
  providedIn: 'root'
})
export class PessoaService {
  usuarioLogado: Usuario;
  constructor(private _httpClient: HttpClient, private _usuarioService: UsuarioService) {
    _usuarioService.usuario$.subscribe((user: Usuario) => {
      this.usuarioLogado = user;
    })

  }
  //#region CRUD
  Get(id: string): Observable<Pessoa> {
    const params = new HttpParams()
      .set('idAssinante', this.usuarioLogado.Id)
      .set('id', id);

    const headers = new HttpHeaders()
      .set('X-User-ID', this.usuarioLogado.Id);

    return this._httpClient.get<Pessoa>(environment.Pessoa.Get, { params, headers });
  }

  GetAll(): Observable<Pessoa[]> {
    const headers = new HttpHeaders()
      .set('X-User-ID', this.usuarioLogado.Id);
    return this._httpClient.get<Pessoa[]>(environment.Pessoa.GetAll, { headers });
  }

  GetAllPaginated(page: number = 1, pageSize: number = 10, filtro: string = ''): Observable<PaginatedResponse<Pessoa>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString())
      .set('filtro', filtro);

    const headers = new HttpHeaders()
      .set('X-User-ID', this.usuarioLogado.Id);

    return this._httpClient.get<PaginatedResponse<Pessoa>>(`${environment.Pessoa.GetAllPaginated}`, { params, headers });
  }

  Add(Pessoa: Pessoa): Observable<Pessoa> {
    const headers = new HttpHeaders()
      .set('Content-Type', 'application/json')
      .set('X-User-ID', this.usuarioLogado.Id);
    return this._httpClient.post<Pessoa>(
      environment.Pessoa.Add,
      Pessoa,
      { headers }
    );
  }
  Update(Pessoa: Pessoa): Observable<Pessoa> {
    const headers = new HttpHeaders()
      .set(
        'Content-Type',
        'application/json'
      )
      .set('X-User-ID', this.usuarioLogado.Id);
    return this._httpClient.put<Pessoa>(
      environment.Pessoa.Update,
      Pessoa,
      { headers }
    );
  }
  Delete(id: string): Observable<ApiResponse> {
    const headers = new HttpHeaders().set(
      'Content-Type',
      'application/json'
    ).set('X-User-ID', this.usuarioLogado.Id);
    const url = `${environment.Pessoa.Delete}/${id}`;
    return this._httpClient.delete<ApiResponse>(url, { headers });
  }
}
