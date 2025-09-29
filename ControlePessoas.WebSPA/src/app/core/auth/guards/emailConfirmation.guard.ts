import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { of } from 'rxjs';

export const EmailConfirmationGuard: CanActivateFn = (route, state) => {

    const router: Router = inject(Router);
    const code = route.queryParams['tk'];

    if (code == null || code.length < 10) {
        // Redirecionando para a página principal se o token estiver ausente
        return of(router.parseUrl('/404-not-found'));
    }
    // Permita a ativação da rota se o código estiver presente
    return true;
};
