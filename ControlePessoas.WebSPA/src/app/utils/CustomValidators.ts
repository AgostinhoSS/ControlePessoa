import { AbstractControl, Validators } from "@angular/forms";

export class CustomValidator {
    constructor() { }

    /**
     * Valida se o CPF é válido. Deve-se informar o CPF sem máscara.
     */
    static isValidCpf() {
        return (control: AbstractControl): { [key: string]: boolean } | null => {
            const cpf = control.value;
            if (!cpf) {
                return null;
            }

            if (!this.isValidCpfFormat(cpf) || this.hasEqualDigits(cpf) || !this.isValidCpfChecksum(cpf)) {
                return { cpfNotValid: true };
            }

            return null;
        };
    }

    /**
     * Valida se o CNPJ é válido. Deve-se informar o CNPJ sem máscara.
     */
    static isValidCnpj() {
        return (control: AbstractControl): { [key: string]: boolean } | null => {
            const cnpj = control.value;
            if (!cnpj) {
                return null;
            }

            if (!this.isValidCnpjFormat(cnpj) || !this.isValidCnpjChecksum(cnpj)) {
                return { cnpjNotValid: true };
            }

            return null;
        };
    }

    /**
     * Valida se o CPF ou CNPJ é válido. Deve-se informar o número sem máscara.
     */
    static isValidCpfOrCnpj() {
        return (control: AbstractControl): { [key: string]: boolean } | null => {
            const value = control.value;
            if (!value) {
                return null;
            }

            if (value.length === 11) {
                // É um CPF
                return this.isValidCpf()(control);
            } else if (value.length === 14) {
                // É um CNPJ
                return this.isValidCnpj()(control);
            } else {
                return { invalidLength: true };
            }
        };
    }

    // Funções de validação para CPF e CNPJ...

    private static isValidCpfFormat(cpf: string): boolean {
        return /^\d{11}$/.test(cpf);
    }


    private static hasEqualDigits(cpf: string): boolean {
        return cpf.split('').every((digit, index, array) => digit === array[0]);
    }


    private static isValidCpfChecksum(cpf: string): boolean {
        const cpfArray = cpf.replace(/[^\d]/g, '').split('').map(Number);

        if (cpfArray.length !== 11) {
            return false;
        }

        const validateDigit = (digits: number[], factor: number) => {
            let total = 0;
            for (let i = 0; i < digits.length; i++) {
                total += digits[i] * factor;
                factor--;
            }
            const remainder = total % 11;
            return remainder < 2 ? 0 : 11 - remainder;
        };

        const firstDigit = validateDigit(cpfArray.slice(0, 9), 10);
        const secondDigit = validateDigit(cpfArray.slice(0, 10), 11);

        return cpfArray[9] === firstDigit && cpfArray[10] === secondDigit;
    }

    private static calculateCpfDigit(cpfArray: number[], factor: number): number {
        const total = cpfArray
            .slice(0, 9)
            .map((value, index) => value * (factor - index))
            .reduce((acc, curr) => acc + curr, 0);

        const remainder = total % 11;
        return remainder < 2 ? 0 : 11 - remainder;
    }

    private static isValidCnpjFormat(cnpj: string): boolean {
        return /^\d{14}$/.test(cnpj);
    }

    private static isValidCnpjChecksum(cnpj: string): boolean {
        const cnpjArray = cnpj.replace(/[^\d]/g, '').split('').map(Number);

        if (cnpjArray.length !== 14) {
            return false;
        }

        const validateDigit = (digits: number[], factor: number) => {
            let total = 0;
            for (let i = 0; i < digits.length; i++) {
                total += digits[i] * factor;
                factor--;
                if (factor === 1) {
                    factor = 9;
                }
            }
            const remainder = total % 11;
            return remainder < 2 ? 0 : 11 - remainder;
        };

        const firstDigit = validateDigit(cnpjArray.slice(0, 12), 5);
        const secondDigit = validateDigit(cnpjArray.slice(0, 13), 6);

        return cnpjArray[12] === firstDigit && cnpjArray[13] === secondDigit;
    }

    private static calculateCnpjDigit(cnpjArray: number[], factor: number): number {
        let total = 0;
        let multiplier = factor;
        for (let i = 0; i < cnpjArray.length - 2; i++) {
            total += cnpjArray[i] * multiplier;
            multiplier = multiplier === 2 ? 9 : multiplier - 1;
        }
        const remainder = total % 11;
        return remainder < 2 ? 0 : 11 - remainder;
    }
}