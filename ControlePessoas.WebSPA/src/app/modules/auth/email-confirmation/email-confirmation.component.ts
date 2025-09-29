import { CommonModule, NgIf } from '@angular/common';
import { ChangeDetectorRef, Component, ViewEncapsulation } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { fuseAnimations } from '@fuse/animations';
import { AuthService } from 'app/core/auth/auth.service';
import { ApiResponse } from 'app/models/DTOs/ApiResponse';

@Component({
    selector: 'auth-confirm-email',
    templateUrl: './email-confirmation.component.html',
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true,
    imports: [RouterLink, CommonModule, MatProgressSpinnerModule],
})
export class AuthEmailConfirmationComponent {
    isLoading: boolean = true;
    mensagem: string = "";
    /**
     * Constructor
     */
    constructor(
        private _authService: AuthService,
        private _formBuilder: UntypedFormBuilder,
        private activatedRouter: ActivatedRoute,
        private _router: Router,
        private _changeDetectoRef: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        const code = this.activatedRouter.snapshot.queryParamMap.get('tk');
        const mail = this.activatedRouter.snapshot.queryParamMap.get('usr');

        this._authService.confirmEmail(mail, code).subscribe(
            {
                next: (response : ApiResponse) => {
                    this.mensagem = response.Message;
                    this.isLoading = false;
                    this._changeDetectoRef.markForCheck();
                },
                error: (error) => {
                    if (error.error == "[object Object]") {
                        this.mensagem = "Ocorreu um erro, por favor tente novamente em alguns minutos";
                    } else {

                        this.mensagem = error.error;
                    }
                    this.isLoading = false;
                    this._changeDetectoRef.markForCheck();
                }
            })
    }

}
