import { Route } from '@angular/router';
import { initialDataResolver } from 'app/app.resolvers';
import { AuthGuard } from 'app/core/auth/guards/auth.guard';
import { NoAuthGuard } from 'app/core/auth/guards/noAuth.guard';
import { LayoutComponent } from 'app/layout/layout.component';
import { Error404Component } from './modules/error/error-404/error-404.component';

// @formatter:off
/* eslint-disable max-len */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
export const appRoutes: Route[] = [

    {
        path: '',
        canActivate: [AuthGuard, NoAuthGuard],
        component: LayoutComponent,
        children: [
            {
                path: '',
                redirectTo: '/sign-out',
                pathMatch: 'full',
            },
            {
                path: '',
                redirectTo: '/sign-in',
                pathMatch: 'full',
            },
        ]
    },
    {
        path: 'signed-in-redirect',
        pathMatch: 'full',
        redirectTo: 'usuario'
    },

    {
        path: '',
        canActivate: [NoAuthGuard],
        canActivateChild: [NoAuthGuard],
        component: LayoutComponent,
        data: {
            layout: 'empty'
        },
        children: [
            // { path: '', redirectTo: 'sign-in', pathMatch: 'full' },
            { path: 'confirmation-required', loadChildren: () => import('app/modules/auth/confirmation-required/confirmation-required.routes') },
            { path: 'forgot-password', loadChildren: () => import('app/modules/auth/forgot-password/forgot-password.routes') },
            { path: 'reset-password', loadChildren: () => import('app/modules/auth/reset-password/reset-password.routes') },
            { path: 'confirm-email', loadChildren: () => import('app/modules/auth/email-confirmation/email-confirmation.routes') },
            { path: 'sign-in', loadChildren: () => import('app/modules/auth/sign-in/sign-in.routes') },
            { path: 'sign-up', loadChildren: () => import('app/modules/auth/sign-up/sign-up.routes') }
        ]
    },

    // Auth routes for authenticated users
    {
        path: '',
        canActivate: [AuthGuard],
        canActivateChild: [AuthGuard],
        component: LayoutComponent,
        data: {
            layout: 'empty'
        },
        children: [
            { path: 'sign-out', loadChildren: () => import('app/modules/auth/sign-out/sign-out.routes') },
            // { path: 'unlock-session', loadChildren: () => import('app/modules/auth/unlock-session/unlock-session.routes') }
        ]
    },

    // Landing routes
    {
        path: '',
        component: LayoutComponent,
        data: {
            layout: 'empty'
        },
        children: [
            { path: 'home', loadChildren: () => import('app/modules/landing/home/home.routes') },
        ]
    },

    // Admin routes
    {
        path: '',
        // canActivate: [AuthGuard],
        // canActivateChild: [AuthGuard],
        component: LayoutComponent,
        resolve: {
            initialData: initialDataResolver
        },
        children: [
            // Rotas do administrador
            {
                path: 'admin',
                canActivateChild: [AuthGuard],
                data: { requiredRoles: ['Admin'] },
                children: [
                    { path: '', pathMatch: 'full', redirectTo: "admin/dashboard" },
                    { path: 'dashboard', loadChildren: () => import('app/modules/admin/dashboard/dashboard.routes') },
                    {
                        path: 'cadastro',
                        canActivate: [AuthGuard],
                        children: [
                            { path: 'pessoa', loadChildren: () => import('app/modules/admin/pessoas/pessoas.routes') },
                        ]
                    },
                    // { path: 'assinantes', loadChildren: () => import('app/modules/admin/cadastro/assinante/assinante.routes') },
                ],
            },
            // Rotas do usuario
            {
                path: 'user',
                // canActivateChild: [AuthGuard],
                data: { requiredRoles: ['User'] },
                children: [
                    { path: 'dashboard', loadChildren: () => import('app/modules/user/dashboard/dashboard.routes') },
                    // { path: 'planos', loadChildren: () => import('app/modules/admin/cadastro/plano/plano.routes') },
                    // { path: 'assinantes', loadChildren: () => import('app/modules/admin/cadastro/assinante/assinante.routes') },
                ],
            },
        ]
    },

    // Rota de página não encontrada
    { path: 'unauthorized', loadChildren: () => import('app/modules/error/error-unauthorized/error-unauthorized.routing') },
    { path: '404-not-found', component: Error404Component },
    { path: '**', redirectTo: '404-not-found' },


];
