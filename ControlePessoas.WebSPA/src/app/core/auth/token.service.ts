import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import jwtDecode from 'jwt-decode';



@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private _token: BehaviorSubject<string> = new BehaviorSubject<string>(null);

  constructor(private _httpClient: HttpClient) {}

  setToken(token: string): void {
    this._token.next(token);
  }

  getToken(): Observable<string> {
    return this._token.asObservable();
  }

  clearToken(): void {
    this._token.next(null);
  }

  getRole(): string {
    const token = this._token.getValue();
    const decodedToken = jwtDecode(token) as { role: string };

    return decodedToken.role;
  }

  refreshToken(): Observable<any> {
    // Implemente a lógica de atualização do token no servidor aqui
    // ...

    return this._httpClient.post<any>('api/refresh-token', {}).pipe(
      tap((response) => {
        const newToken = response.accessToken;
        this.setToken(newToken);
      })
    );
  }
}
