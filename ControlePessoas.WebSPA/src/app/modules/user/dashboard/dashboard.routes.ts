import { Routes } from "@angular/router";
import { UserDashboardComponent } from "./dashboard.component";

export default [
    {
        path: '',
        component: UserDashboardComponent,
        // resolve: {
        //     data: usuarioDashboardResolver,
        // }
    },
] as Routes;