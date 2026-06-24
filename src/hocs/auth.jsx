import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router";

// CUSTOM HOOK
export const useAuth = () => {
    const { user, login, logout } = useContext(AuthContext);

    const isAuthenticated = !!user;

    const register = () => {}
    const recoveryPassword = () => {}
    const loginWithToken = (token) => {}

    return { isAuthenticated, user, login, logout, register, recoveryPassword, loginWithToken };
}

// HOC
export const withAuth = (WrappedComponent) => {
    return function ProtectedComponent(props) {
        const { isAuthenticated } = useAuth();

        if (!isAuthenticated) {
            return <Navigate to="/home" />;
        }

        // Cualquier usuario logueado puede ver el componente
        return <WrappedComponent {...props} />;
    }
}

