import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    standalone: true,
    selector: 'Pessoas-component',
    template: `
                 <router-outlet> </router-outlet>
            `,
    imports: [
        RouterOutlet,
    ]
})
export class PessoasComponent {

}
