import api from '../api/axios.js'

export const registerUser = (data) => {
    return api.post("/auth/register", data);
}

export const login = (data) => {
    return api.post("/auth/login", data);
}

export const logout = () => {
    return api.post("/auth/logout");
}

export const currentUser = () => {
    return api.get("/auth/me");
}