import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthUtils } from 'app/core/auth/auth.utils';
import { catchError, Observable, of, Subject, switchMap, takeUntil, throwError } from 'rxjs';


import { JwtHelperService } from '@auth0/angular-jwt';
import { UsuarioService } from '../usuario/usuario.service';
import { environment } from 'environments/environment';
import { Usuario } from 'app/models/entities/Usuario';
import { ResetPasswordModel } from 'app/models/DTOs/AuthModel';
import { ApiResponse } from 'app/models/DTOs/ApiResponse';
@Injectable({ providedIn: 'root' })
export class AuthService {
    private _authenticated: boolean = false;
    private jwtHelper: JwtHelperService;
    private _unsubscribeAll: Subject<any> = new Subject<any>();
    /**
     * Constructor
     */
    constructor(
        private _httpClient: HttpClient,
        private _userService: UsuarioService,
    ) {
        this.jwtHelper = new JwtHelperService();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Accessors
    // -----------------------------------------------------------------------------------------------------

    /**
     * Setter & getter for access token
     */
    set accessToken(token: string) {
        localStorage.setItem('accessToken', token);
    }

    get accessToken(): string {
        return localStorage.getItem('accessToken') ?? '';
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Forgot password
     *
     * @param email
     */
    forgotPassword(email: string): Observable<any> {
        return this._httpClient.post(environment.Auth.forgotPassword, `"${email}"`, {
            headers: new HttpHeaders({ 'Content-Type': 'application/json' })
        });
    }

    /**
     * Reset password
     *
     * @param password
     */
    resetPassword(password: ResetPasswordModel): Observable<any> {
        return this._httpClient.post(environment.Auth.resetPassword, password);
    }

    /**
     * Sign in
     *
     * @param credentials
     */
    signIn(credentials: { email: string; password: string }): Observable<any> {
        // Throw error, if the user is already logged in
        if (this._authenticated) {
            return throwError('O usuário já está logado.');
        }

        return this._httpClient.post(environment.Auth.signin, credentials).pipe(
            switchMap((response: any) => {
                // Armazene o token de acesso no armazenamento local
                this.accessToken = response.accessToken;

                // Defina o sinalizador autenticado como verdadeiro
                this._authenticated = true;

                // Armazene o usuário no serviço do usuário
                this._userService.usuario = response.User;


                // Retorne um novo observável com a resposta
                return of(response);
            }),
        );
    }

    /**
     * Sign in using the access token
     */
    signInUsingToken(): Observable<any> {
        // Sign in using the token
        const tokenRequest = { accessToken: this.accessToken };
        return this._httpClient.post(environment.Auth.signinWithToken, tokenRequest).pipe(
            catchError(() => {
                // Handle errors and return false
                this.signOut();
                return of(false);
            }),
            switchMap((response: any) => {
                if (response.accessToken) {
                    this.accessToken = response.accessToken;
                }

                // Set the authenticated flag to true
                this._authenticated = true;

                // Store the user on the user service
                this._userService.usuario = response.User;
                // Return true
                return of(true);
            }),
        );
    }


    /**
     * Sign out
     */
    signOut(): Observable<any> {
        // Remove the access token from the local storage
        localStorage.removeItem('accessToken');

        // Set the authenticated flag to false
        this._authenticated = false;

        // Return the observable
        return of(true);
    }

    /**
     * Sign up
     *
     * @param user
     */
    signUp(user: Usuario): Observable<Usuario> {
        return this._httpClient.post<Usuario>(environment.Auth.signUp, user);
    }
    confirmEmail(email: string, token: string): Observable<ApiResponse> {
        const url = `${environment.Auth.ConfirmEmail}?email=${encodeURIComponent(email)}&token=${encodeURIComponent(token)}`;
        return this._httpClient.get<ApiResponse>(url);
    }


    /**
     * Unlock session
     *
     * @param credentials
     */
    unlockSession(credentials: { email: string; password: string }): Observable<any> {
        return this._httpClient.post('api/auth/unlock-session', credentials);
    }

    /**
     * Check the authentication status
     */
    check(): Observable<boolean> {
        // Check if the user is logged in
        if (this._authenticated) {
            return of(true);
        }

        // Check the access token availability
        if (!this.accessToken) {
            return of(false);
        }

        // Check the access token expire date
        if (AuthUtils.isTokenExpired(this.accessToken)) {
            return of(false);
        }

        // If the access token exists, and it didn't expire, sign in using it
        return this.signInUsingToken();

    }


    public isAuthenticated(): boolean {
        const token = this.accessToken;
        console.log("Token")
        console.log(token);
        return token && !this.jwtHelper.isTokenExpired(token);

    }

    public getUserRole(): string | null {
        const token = this.accessToken;
        if (token) {
            const decodedToken = this.jwtHelper.decodeToken(token);
            return decodedToken.role;
        }
        return null;
    }

}
