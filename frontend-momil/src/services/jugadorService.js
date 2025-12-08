import api from './api';

const listarTodos = async () => {
    const response = await api.get('/jugadores');
    return response.data;
};

const crear = async (datos) => {
    const response = await api.post('/jugadores/registrar', datos);
    return response.data;
};

// --- NUEVAS FUNCIONES ---
const actualizar = async (id, datos) => {
    const response = await api.put(`/jugadores/${id}`, datos);
    return response.data;
};

const eliminar = async (id) => {
    await api.delete(`/jugadores/${id}`);
};
// ------------------------

export default { listarTodos, crear, actualizar, eliminar };