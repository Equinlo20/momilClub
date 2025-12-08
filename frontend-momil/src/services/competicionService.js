import api from './api';

// Obtener todas las temporadas (y sus torneos por dentro)
const listarTemporadas = async () => {
    const response = await api.get('/competiciones/temporadas');
    return response.data;
};

// Crear una nueva temporada
const crearTemporada = async (datos) => {
    const response = await api.post('/competiciones/temporadas', datos);
    return response.data;
};

// Crear un nuevo torneo dentro de una temporada
const crearTorneo = async (datos) => {
    const response = await api.post('/competiciones/torneos', datos);
    return response.data;
};

export default { listarTemporadas, crearTemporada, crearTorneo };