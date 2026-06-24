const BASE_URL = "https://jsonplaceholder.typicode.com/users";

export const getUsers = (id) => {
    const url = id ? `${BASE_URL}/${id}` : BASE_URL;
    return fetch(url).then(res => ({ data: res.json() }));
};

export const addUser = (user) => {
    return fetch(BASE_URL, {
        method: "POST",
        body: JSON.stringify(user)
    }).then(res => ({ data: res.json() }));
};

export const removeUser = (id) => {
    return fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    }).then(res => ({ data: res.json() }));
};

export const updateUser = (id, user) => {
    return fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(user)
    }).then(res => ({ data: res.json() }));
};