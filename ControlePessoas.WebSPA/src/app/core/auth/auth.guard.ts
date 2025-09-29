 import { inject } from '@angular/core';
 import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
 import { AuthService } from 'app/core/auth/auth.service';
 import { of, switchMap } from 'rxjs';
 export const AuthGuard: CanActivateFn | CanActivateChildFn = (route, state) =>
 { 

     const router: Router = inject(Router);
     const authService = inject(AuthService);
     // Check the authentication status
     const requiredRoles = route.data.requiredRoles as string[];
     const data  = route.data as string[];
     const userRole = authService.getUserRole();
     return inject(AuthService).check().pipe(
         switchMap((authenticated) =>
         {
             // If the user is not authenticated...
             if ( !authenticated )
             {
                 // Redirect to the sign-in page with a redirectUrl param
                 const redirectURL = state.url === '/sign-out' ? '' : `redirectURL=${state.url}`;
                 const urlTree = router.parseUrl(`sign-in?${redirectURL}`);
                 return of(urlTree);
             }

             if (requiredRoles && Array.isArray(requiredRoles) && requiredRoles.includes(userRole)) {
                return of(true);
              } else {
                console.log('Acesso não autorizado para rota:', state.url);
                // Redireciona para uma página de acesso não autorizado
                router.navigate(['/unauthorized']);
                return of(false); // Bloqueia o acesso à rota
              }
         }),
     );
 };