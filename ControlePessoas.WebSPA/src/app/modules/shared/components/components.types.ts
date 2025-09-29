export class CustomOptionsSelect {
    display: string;
    value: string | any;

    constructor(valor: string | any, display: string) {
        this.display = display;
        this.value = valor;
    }
}
