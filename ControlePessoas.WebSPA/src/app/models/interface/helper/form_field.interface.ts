import { ValidatorFn } from '@angular/forms';

export interface FormField {
  name: string;                         // Nome do controle no FormGroup
  modelKey?: string;                    // Chave do model para preenchimento (se for diferente de name)
  type: 'color' | 'date' | 'datetime-local' | 'email' | 'month' | 'number' | 'password' | 'search' | 'tel' | 'text' | 'time' | 'url' | 'week' | 'single-select' | 'multi-select';
  label?: string;
  initialValue?: any;
  validators?: ValidatorFn[];

  // Para campos de seleção:
  options?: any[];
  displayField?: string;                // Padrão: 'name'
  valueField?: string;                  // Padrão: 'id'

  // Para habilitar pesquisa dentro do select:
  enableSearch?: boolean;

  // Opcional: classes para layout
  wrapperClass?: string;
  readonly?: boolean;
  disabled?: boolean;
  
  // Para campos de texto multilinha:
  multiline?: boolean;
  minRows?: number;
  maxRows?: number;

  link?: {
    field: string;        // Nome do form field pai
    optionField: string;  // Propriedade na opção deste campo a ser filtrada
    targetField: string;  // Propriedade na opção do campo vinculado a ser comparada
  };
  originalOptions?: any[];

  mask?: {
    expression?: string; // A máscara propriamente dita (ex: '000.000.000-00')
    specialCharacters?: string[];
    patterns?: { [character: string]: { pattern: RegExp, optional?: boolean } };
    prefix?: string;
    instantPrefix?: boolean;
    suffix?: string;
    dropSpecialCharacters?: boolean | string[];
    showMaskTyped?: boolean;
    allowNegativeNumbers?: boolean;
    placeHolderCharacter?: string;
    clearIfNotMatch?: boolean;
    leadZeroDateTime?: boolean;
    thousandSeparator?: string;
    separatorLimit?: number;
  };
}
