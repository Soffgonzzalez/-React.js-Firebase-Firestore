import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const User = ({ email, age, country, active }) => {
    const { user } = useContext(AuthContext);

    return (
        <div>
            <ul>
                <li>Email: {email}</li>
                <li>Age: {age}</li>
                <li>Country: {country}</li>
                <li>Activo: {active ? "Sí" : "No"}</li>
            </ul>
            {user && <p>Bienvenido {user.name}</p>}
        </div>
    );
}
export default User;