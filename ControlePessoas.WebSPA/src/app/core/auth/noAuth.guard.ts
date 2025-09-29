import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { AuthService } from 'app/core/auth/auth.service';
import { of, switchMap } from 'rxjs';

export const NoAuthGuard: CanActivateFn | CanActivateChildFn = (route, state) => {
    const router: Router = inject(Router);
    const authService = inject(AuthService);
    // Check the authentication status
    return inject(AuthService).check().pipe(
        switchMap((authenticated) => {
            // If the user is authenticated...
            if (authenticated) {
                const userRole = authService.getUserRole();
                if (userRole === 'Admin') {
                    return of(router.parseUrl('admin/dashboard'));
                } else if (userRole === 'Especialista') {
                    return of(router.parseUrl('especialista/dashboard'));
                } else if (userRole === 'Usuario') {
                    return of(router.parseUrl('usuario/dashboard'));
                } else {
                    authService.signOut();
                }
            }
            // Allow the access
            return of(true);
        }),
    );
};
