import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, Router, RouterStateSnapshot } from '@angular/router';
import { catchError, forkJoin, of, tap, throwError } from 'rxjs';
import { PessoaService } from '../services/pessoa.service';

export const PessoaListResolver: ResolveFn<any> = (route, state) => {
    const router = inject(Router);
    const service = inject(PessoaService); // Injetando serviço

    return forkJoin({
        Pessoas: service.GetAllPaginated()
    }).pipe(
        catchError(error => {
            router.navigate(['generic-error']);
            throw error;
        }));

};


export const PessoaDetailsResolver = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const service = inject(PessoaService);
    const router = inject(Router);
    const id = route.paramMap.get('id');
    return forkJoin({
        Pessoa: id == 'add' ? of(null) : service.Get(id),
    }).pipe(
        catchError((error) => {
            // Log the error
            console.error(error);

            // Get the parent url
            const parentUrl = state.url.split('/').slice(0, -1).join('/');

            // Navigate to there
            router.navigateByUrl(parentUrl);

            // Throw an error
            return throwError(error);
        }))
};
