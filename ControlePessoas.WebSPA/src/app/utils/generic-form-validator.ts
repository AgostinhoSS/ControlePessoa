import { AbstractControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

export class ServerError {
    public field: string;
    public message: string;
}

export class ServerErrorList {
    public Named: { [key: string]: [string] } = {};
    public Generic: string[] = [];
}

export class GenericValidator {
    constructor(
        private validationMessages: { [key: string]: { [key: string]: any } }
    ) { }

    processMessages(container: FormGroup): { [key: string]: [any] } {
        let messages = {};
        for (let controlKey in container.controls) {
            if (container.controls.hasOwnProperty(controlKey)) {
                let c = container.controls[controlKey];

                if (c instanceof FormGroup) {
                    let childMessages = this.processMessages(c);
                    Object.assign(messages, childMessages);
                } else {
                    if (this.validationMessages[controlKey]) {
                        messages[controlKey] = [];
                        if ((c.dirty || c.touched) && c.errors) {
                            Object.keys(c.errors).map((messageKey) => {
                                if (
                                    this.validationMessages[controlKey][
                                    messageKey
                                    ]
                                ) {
                                    messages[controlKey].push(
                                        this.validationMessages[controlKey][
                                        messageKey
                                        ]
                                    );
                                }
                            });
                        }
                    }
                }
            }
        }
        return messages;
    }
    processServerErros(
        container: FormGroup,
        erros: ServerError[]
    ): ServerErrorList {
        let campos: string[] = [];
        let messages = new ServerErrorList();

        for (let controlKey in container.controls) {
            if (container.controls.hasOwnProperty(controlKey)) {
                campos.push(controlKey);
            }
        }

        erros.forEach(function (erro) {
            if (campos.includes(erro.field)) {
                if (!messages.Named[erro.field]) {
                    messages.Named[erro.field] = [erro.message];
                } else {
                    messages.Named[erro.field].push(erro.message);
                }
            } else {
                messages.Generic.push(erro.message);
            }
        });
        return messages;
    }

    static isValidPhone() {
        return (control: AbstractControl): Validators => {
            const cpf = control.value;
            if (cpf) {
                var regexp = new RegExp(
                    '/^([1-9]{2}) (?:[2-8]|9[0-9])[0-9]{3}-[0-9]{4}$/'
                );
                return regexp.test(cpf);
            }
            return null;
        };
    }

    static isValidCEP() {
        return (control: AbstractControl): Validators => {
            const cpf = control.value;
            if (cpf) {
                var regexp = new RegExp(
                    '/^([d]{2})([d]{3})([d]{3})|^[d]{2}.[d]{3}-[d]{3}/'
                );
                return regexp.test(cpf);
            }
            return null;
        };
    }

    static isValidCgc() {
        return (control: AbstractControl): Validators => {
            const cpf = control.value;
            if (cpf) {
                var regexp = new RegExp(
                    '/^([0-9]{3}.?[0-9]{3}.?[0-9]{3}-?[0-9]{2}|[0-9]{2}.?[0-9]{3}.?[0-9]{3}/?[0-9]{4}-?[0-9]{2})$/'
                );
                return regexp.test(cpf);
            }
            return null;
        };
    }

    static isValidCpf() {
        return (
            control: AbstractControl
        ): { [key: string]: boolean } | null => {
            const cpf = control.value;
            if (!cpf) {
                return null;
            }

            if (
                !this.isValidCpfFormat(cpf) ||
                this.hasEqualDigits(cpf) ||
                !this.isValidCpfChecksum(cpf)
            ) {
                return { cpfNotValid: true };
            }

            return null;
        };
    }

    /**
     * Valida se o CNPJ é válido. Deve-se informar o CNPJ sem máscara.
     */
    static isValidCnpj() {
        return (
            control: AbstractControl
        ): { [key: string]: boolean } | null => {
            const cnpj = control.value;
            if (!cnpj) {
                return null;
            }

            if (
                !this.isValidCnpjFormat(cnpj) ||
                !this.isValidCnpjChecksum(cnpj)
            ) {
                return { cnpjNotValid: true };
            }

            return null;
        };
    }
    /**
     * Valida se o CPF ou CNPJ é válido. Deve-se informar o número sem máscara.
     */
    static isValidCpfOrCnpj() {
        return (
            control: AbstractControl
        ): { [key: string]: boolean } | null => {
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

    private static calculateCpfDigit(
        cpfArray: number[],
        factor: number
    ): number {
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

    private static calculateCnpjDigit(
        cnpjArray: number[],
        factor: number
    ): number {
        let total = 0;
        let multiplier = factor;
        for (let i = 0; i < cnpjArray.length - 2; i++) {
            total += cnpjArray[i] * multiplier;
            multiplier = multiplier === 2 ? 9 : multiplier - 1;
        }
        const remainder = total % 11;
        return remainder < 2 ? 0 : 11 - remainder;
    }

    static dataInicioMaiorQueFim(controlPath: string, matchingControlPath: string): ValidatorFn {
        return (formGroup: AbstractControl): ValidationErrors | null => {
            // Get the control and matching control
            const control = formGroup.get(controlPath);
            const matchingControl = formGroup.get(matchingControlPath);

            // Return if control or matching control doesn't exist
            if (!control || !matchingControl) {
                return null;
            }

            // Delete the mustMatch error to reset the error on the matching control
            if (matchingControl.hasError('dataInvalida')) {
                delete matchingControl.errors.mustMatch;
                matchingControl.updateValueAndValidity();
            }

            // Don't validate empty values on the matching control
            // Don't validate if values are matching
            if (matchingControl.value == null || matchingControl.value.length === 0 || control.value === matchingControl.value) {
                return null;
            }
            // Prepare the validation errors
            if (control.value && matchingControl.value && new Date(control.value) > new Date(matchingControl.value)) {
                const errors = { dataInvalida: true };

                // Set the validation error on the matching control
                matchingControl.setErrors(errors);

                // Return the errors
                return errors;

            }

        };
    }
    static NumeroUmMaiorQueDois(controlPath: string, matchingControlPath: string): ValidatorFn {
        return (formGroup: AbstractControl): ValidationErrors | null => {
            // Get the control and matching control
            const control = formGroup.get(controlPath);
            const matchingControl = formGroup.get(matchingControlPath);

            // Return if control or matching control doesn't exist
            if (!control || !matchingControl) {
                return null;
            }

            // Delete the mustMatch error to reset the error on the matching control
            if (matchingControl.hasError('numMaior')) {
                delete matchingControl.errors.mustMatch;
                matchingControl.updateValueAndValidity();
            }

            // Don't validate empty values on the matching control
            // Don't validate if values are matching
            if (matchingControl.value == null || matchingControl.value.length === 0) {
                return null;
            }
            // Prepare the validation errors
            if (control.value && matchingControl.value && control.value > matchingControl.value) {
                const errors = { numMaior: true };

                // Set the validation error on the matching control
                matchingControl.setErrors(errors);

                // Return the errors
                return errors;

            }

        };
    }
    static NumeroUmMenorQueDois(controlPath: string, matchingControlPath: string): ValidatorFn {
        return (formGroup: AbstractControl): ValidationErrors | null => {
            // Get the control and matching control
            const control = formGroup.get(controlPath);
            const matchingControl = formGroup.get(matchingControlPath);

            // Return if control or matching control doesn't exist
            if (!control || !matchingControl) {
                return null;
            }

            // Delete the mustMatch error to reset the error on the matching control
            if (matchingControl.hasError('numMenor')) {
                delete matchingControl.errors.mustMatch;
                matchingControl.updateValueAndValidity();
            }

            // Don't validate empty values on the matching control
            // Don't validate if values are matching
            if (matchingControl.value == null || matchingControl.value.length === 0) {
                return null;
            }
            // Prepare the validation errors
            if (control.value && matchingControl.value && control.value < matchingControl.value) {
                const errors = { numMenor: true };

                // Set the validation error on the matching control
                matchingControl.setErrors(errors);

                // Return the errors
                return errors;

            }

        };
    }

    static QuantidadeNaoPodeSerZero(controlPath: string): ValidatorFn {
        return (formGroup: AbstractControl): ValidationErrors | null => {
            // Get the control
            const control = formGroup.get(controlPath);
    
            // Return if control doesn't exist
            if (!control) {
                return null;
            }
    
            // Delete the quantidadeZero error to reset the error on the control
            if (control.hasError('quantidadeZero')) {
                delete control.errors['quantidadeZero'];
                if (Object.keys(control.errors).length === 0) {
                    control.setErrors(null);
                }
                control.updateValueAndValidity();
            }
    
            // Don't validate empty values
            if (control.value === null || control.value === undefined || control.value === '') {
                return null;
            }
    
            // Check if value is zero
            if (Number(control.value) === 0) {
                const errors = { quantidadeZero: true };
                control.setErrors(errors);
                return errors;
            }
    
            return null;
        };
    }

}
