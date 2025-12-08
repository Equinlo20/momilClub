import api from './api';

const listarEntrenadores = async () => api.get('/entrenadores').then(res => res.data); // Ojo: Necesitas crear este GET en backend si no existe, o usar repositorios
// *Nota Rápida:* En los pasos anteriores solo creamos el POST (/registrar). 
// Para listar, asumiremos que agregarás los @GetMapping en EntrenadorController, AsistenteController y AcudienteController en Java.
// Si no quieres editar Java ahora, podemos saltar esto, pero lo ideal es tener los GET.

const listarAsistentes = async () => {
    // Si no tienes el endpoint GET en Java, esto fallará. 
    // Asegúrate de agregar @GetMapping en AsistenteController que retorne asistenteRepository.findAll()
    try { return (await api.get('/asistentes')).data; } catch(e) { return []; } 
};

const listarAcudientes = async () => {
    try { return (await api.get('/acudientes')).data; } catch(e) { return []; }
};

// --- NUEVAS FUNCIONES DE REGISTRO ---
const crearAsistente = async (datos) => {
    const response = await api.post('/asistentes/registrar', datos);
    return response.data;
};

const crearAcudiente = async (datos) => {
    const response = await api.post('/acudientes/registrar', datos);
    return response.data;
};

const actualizarAsistente = async (id, datos) => {
    const response = await api.put(`/asistentes/${id}`, datos);
    return response.data;
};

const eliminarAsistente = async (id) => {
    await api.delete(`/asistentes/${id}`);
};

const actualizarAcudiente = async (id, datos) => {
    const response = await api.put(`/acudientes/${id}`, datos);
    return response.data;
};

const eliminarAcudiente = async (id) => {
    await api.delete(`/acudientes/${id}`);
};

export default { 
    listarAsistentes, listarAcudientes, 
    crearAsistente, crearAcudiente,
    actualizarAsistente, eliminarAsistente,
    actualizarAcudiente, eliminarAcudiente
};
