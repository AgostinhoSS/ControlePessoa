import { Routes } from "@angular/router";
import { PessoasComponent } from "./pessoas.component";
import { PessoaIndexComponent } from "./pessoa-index/pessoa-index.component";
import { PessoaDetailsComponent } from "./pessoa-details/pessoa-details.component";
import { PessoaDetailsResolver, PessoaListResolver } from "app/modules/resolvers/pessoa.resolver";

export default [
    {
        path: "",
        component: PessoasComponent,
        children: [
            {
                path: '',
                component: PessoaIndexComponent,
                resolve: {
                    dataResolved: PessoaListResolver,
                },
                children: [
                    {
                        path: 'details/:id',
                        component: PessoaDetailsComponent,
                        data: { requiredRoles: [''] },
                        resolve: {
                            dataResolved: PessoaDetailsResolver
                        },
                    },
                    {
                        path: 'new-item',
                        component: PessoaDetailsComponent,
                        data: { requiredRoles: [''] },

                    },
                ]
            },
        ]
    },
] as Routes;