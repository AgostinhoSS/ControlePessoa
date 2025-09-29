import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import {Router, RouterLink, RouterModule} from '@angular/router';

@Component({
    selector       : 'error-unauthorized',
    templateUrl    : './error-unauthorized.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [RouterModule]
})
export class ErrorUnauthorizedComponent
{
    /**
     * Constructor
     */
    constructor()
    {
    }
    
}
