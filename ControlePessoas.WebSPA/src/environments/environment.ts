import { update } from "lodash";

const baseUrl = 'https://localhost:7192/api';

export const environment = {
    production: false,

    //#region AUTH
    Auth: {
        signin: `${baseUrl}/Auth/signin`,
        signinWithToken: `${baseUrl}/Auth/LoginWithToken`,
        signUp: `${baseUrl}/Auth/SignUp`,
        ConfirmEmail: `${baseUrl}/Auth/ConfirmEmail`,
        forgotPassword: `${baseUrl}/Auth/ForgotPassword`,
        resetPassword: `${baseUrl}/Auth/ResetPassword`,
    },
    //#endregion

    //#region PESSOA
    Pessoa: {
        Get: `${baseUrl}/Pessoa/Get`,
        Add: `${baseUrl}/Pessoa/Add`,
        Update: `${baseUrl}/Pessoa/Update`,
        Delete: `${baseUrl}/Pessoa/Delete`,
        GetAll: `${baseUrl}/Pessoa/GetAll`,
        GetAllPaginated: `${baseUrl}/Pessoa/GetAllPaginated`,
    },
    //#endregion
    
};
