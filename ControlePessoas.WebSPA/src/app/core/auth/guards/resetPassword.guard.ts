import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { of } from 'rxjs';

export const ResetPasswordGuard: CanActivateFn = (route, state) => {

    const router: Router = inject(Router);
    const code = route.queryParams['code'];

    if (code == null || code.length < 10) {
        // Redirecionando para a página principal se o token estiver ausente
        return of(router.parseUrl('/'));
    }
    // Permita a ativação da rota se o código estiver presente
    return true;
};
