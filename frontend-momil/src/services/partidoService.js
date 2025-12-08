import api from './api';

// 1. Listar partidos de un torneo específico
const listarPorTorneo = async (idTorneo) => {
    const response = await api.get(`/partidos/torneo/${idTorneo}`);
    return response.data;
};

// 2. Programar un nuevo partido
const programar = async (datos) => {
    const response = await api.post('/partidos/programar', datos);
    return response.data;
};

// 3. Registrar resultado (goles)
const registrarResultado = async (idPartido, datos) => {
    const response = await api.put(`/partidos/${idPartido}/resultado`, datos);
    return response.data;
};

export default { listarPorTorneo, programar, registrarResultado };