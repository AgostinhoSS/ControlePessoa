import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import {Router, RouterLink} from '@angular/router';

@Component({
    selector       : 'error-404',
    templateUrl    : './error-404.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class Error404Component
{
    /**
     * Constructor
     */
    constructor()
    {
    }
}
