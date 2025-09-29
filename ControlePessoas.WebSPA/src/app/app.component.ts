import { registerLocaleData } from '@angular/common';
import { Component, LOCALE_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import localePt from '@angular/common/locales/pt';
import { FaviconService } from './favicon.service';
registerLocaleData(localePt);
@Component({
    selector   : 'app-root',
    templateUrl: './app.component.html',
    styleUrls  : ['./app.component.scss'],
    standalone : true,
    imports    : [RouterOutlet],
    providers: [
        { provide: LOCALE_ID, useValue: 'pt-BR' }
    ]
})
export class AppComponent
{
    /**
     * Constructor
     */
    constructor(private faviconService: FaviconService) {
        // O serviço é inicializado automaticamente
      }
}
