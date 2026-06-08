import axios from 'axios';

 const BASE = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: BASE,
    withCredentials: true,
});

export const registerUser = async ({ username, email, password }) => {
    try {
        const response = await api.post(`/api/users/register`, {
            username,
            email,
            password,
        });
        return response.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export const loginUser = async ({ email, password }) => {
    try {
        const response = await api.post(`/api/users/login`, {
            email,
            password,
        });
        return response.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export const logoutUser = async () => {
    try {
        const response = await api.get(`/api/users/logout`);
        return response.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export const getMe = async () => {
    try {
        const response = await api.get(`/api/users/me`);
        return response.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
}