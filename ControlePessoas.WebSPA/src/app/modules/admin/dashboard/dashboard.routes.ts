import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard.component";

export default [
    {
        path: '',
        component: DashboardComponent,
        // resolve: {
        //     data: usuarioDashboardResolver,
        // }
    },
] as Routes;