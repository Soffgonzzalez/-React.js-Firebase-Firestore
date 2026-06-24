
import { useState, useEffect } from "react";
import { services } from "../../../services";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        services.placeholder.getUsers()
            .then(response => {
                setUsers(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Cargando usuarios...</p>

    return (
        <div>
            <h1>Users</h1>
            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}
export default Users;