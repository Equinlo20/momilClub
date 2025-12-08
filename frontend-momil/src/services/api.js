import axios from 'axios';

const baseURL = 'http://3.80.112.9:8080/api'; 

const api = axios.create({
    baseURL: baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// 2. Interceptor: Antes de enviar cualquier petición, poner el Token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token'); // Buscar el token guardado
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // Pegarlo como carnet
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;