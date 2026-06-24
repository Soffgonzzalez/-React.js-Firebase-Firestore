import { useState } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState({
        role: "admin",
        name: "sofia",
        email: "user@example.com"
    });

    const login = (userData) => {
    setUser(userData);
    };

    const logout = () => {
        setUser(null);
    }

    const recoveryPassword = (email) => {
     console.log("Recovery password for:", email);
    };

    const logginWithToken = (token) => {
     console.log("Login with token:", token);
    };

    return (
        <AuthContext.Provider
            value={{
            user,
            login,
            logout,
            recoveryPassword,
            logginWithToken,
      }}
    >
      {children}
    </AuthContext.Provider>
    );
};