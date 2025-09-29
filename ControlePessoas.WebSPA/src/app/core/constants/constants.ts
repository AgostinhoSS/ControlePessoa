import { IConfig } from "ngx-mask";

export const MY_DATE_FORMATS = {
    parse: {
      dateInput: 'DD MMMM YYYY',
    },
    display: {
      dateInput: 'DD/MM/YYYY',
      monthYearLabel: 'MMM YYYY',
      dateA11yLabel: 'LL',
      monthYearA11yLabel: 'MMMM YYYY',
    },
  };

export const NEW_GUID = '00000000-0000-0000-0000-000000000000';
  export const maskConfig: Partial<IConfig> = {
    validation: false,
  };
