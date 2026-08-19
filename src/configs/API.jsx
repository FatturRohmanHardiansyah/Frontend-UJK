import axios from "axios";

const API = axios.create({
    baseURL: 'http://localhost:3000/api',
    headers: {
        "Content-Type": "application/json",
    },
});

API.interceptors.request.use(
    (config) => {
        if ((config.method === 'put' || config.method === 'post') && config.data) {
            console.log("Original data:", config.data);
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default API;