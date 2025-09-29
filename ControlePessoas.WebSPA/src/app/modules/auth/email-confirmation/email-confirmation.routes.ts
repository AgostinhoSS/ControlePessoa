import { Routes } from '@angular/router';
import { AuthEmailConfirmationComponent } from './email-confirmation.component';
import { EmailConfirmationGuard } from 'app/core/auth/guards/emailConfirmation.guard';
export default [
    {
      path: '',
      component: AuthEmailConfirmationComponent,
      canActivate: [EmailConfirmationGuard],
    },
  ] as Routes;
  