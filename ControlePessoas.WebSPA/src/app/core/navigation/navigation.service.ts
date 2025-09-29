import { cloneDeep } from 'lodash';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FuseNavigationItem } from '@fuse/components/navigation';
import { Navigation } from 'app/core/navigation/navigation.types';
import { Observable, ReplaySubject, of, tap } from 'rxjs';
import { AuthService } from '../auth/auth.service';
import { menuAdmin} from './menu.data';
@Injectable({ providedIn: 'root' })
export class NavigationService {
    private _navigation: ReplaySubject<Navigation> = new ReplaySubject<Navigation>(1);
    public menu : FuseNavigationItem[];
    /**
     * Constructor
     */
    constructor(private _httpClient: HttpClient, private _authService: AuthService,)
    {

    }
    // -----------------------------------------------------------------------------------------------------
    // @ Accessors
    // -----------------------------------------------------------------------------------------------------

    /**
     * Getter for navigation
     */
    get navigation$(): Observable<Navigation> {
        return this._navigation.asObservable();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Get all navigation data
     */
    get(): Observable<Navigation> {
        const userRole = this._authService.getUserRole();
        let menu: FuseNavigationItem[];

        switch (userRole) {
            case 'Admin':
                menu = menuAdmin;
                break;
            default:
                console.error("Menu para Role não definida corretamente");
                this._authService.signOut();
                return of(null); // Retorna um Observable nulo quando o role não é identificado
        }

        const navigation: Navigation = { compact: cloneDeep(menu) };
        this._navigation.next(navigation); // Atualiza o BehaviorSubject

        return of(navigation); // Retorna o Observable do menu selecionado
    }
}
