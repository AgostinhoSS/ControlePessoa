import { Injectable } from '@angular/core';
//SERVIÇO PARA O FAVICON SE AJUSTAR AO TEMA DO SISTEMA
@Injectable({
  providedIn: 'root',
})
export class FaviconService {
  private lightFavicon: string = 'assets/favicon/favicon-ligth.png';
  private darkFavicon: string = 'assets/favicon/favicon-dark.png';

  constructor() {
    this.setFavicon();
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      this.setFavicon();
    });
  }

  private setFavicon(): void {
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const faviconPath = isDarkMode ? this.lightFavicon: this.darkFavicon ;
    const link: HTMLLinkElement = document.querySelector("link[rel~='icon']");
    if (link) {
      link.href = faviconPath;
    }
  }

}
