import { createContext } from "react";

export const AuthContext = createContext({
    user: undefined,
    login: () => {},
    logout: () => {},
    recoveryPassword: () => {},
    logginWithToken: () => {}
});
