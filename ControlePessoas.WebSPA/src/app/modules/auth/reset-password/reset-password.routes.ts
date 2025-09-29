import { Routes } from '@angular/router';
import { ResetPasswordGuard } from 'app/core/auth/resetPassword.guard';
import { AuthResetPasswordComponent } from 'app/modules/auth/reset-password/reset-password.component';

export default [
  {
    path: '',
    component: AuthResetPasswordComponent,
    canActivate: [ResetPasswordGuard],
  },
] as Routes;
