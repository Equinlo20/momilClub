import api from './api';

// ... imports
const listarMensualidades = async (idAcudiente = null) => {
    // Si mandamos ID, filtra. Si no, trae todo.
    const url = idAcudiente ? `/finanzas/listar?idAcudiente=${idAcudiente}` : '/finanzas/listar';
    const response = await api.get(url);
    return response.data;
};

// 1. Ver el historial de pagos de un niño
const verEstadoCuenta = async (idJugador) => {
    const response = await api.get(`/finanzas/jugador/${idJugador}`);
    return response.data;
};

// 2. Generar una nueva deuda (Cobrar mes)
const generarCobro = async (datos) => {
    const response = await api.post('/finanzas/generar-cobro', datos);
    return response.data;
};

// 3. Registrar que el padre pagó
const pagar = async (idMensualidad, fechaPago) => {
    const response = await api.put(`/finanzas/pagar/${idMensualidad}`, { fechaPago });
    return response.data;
};



export default { verEstadoCuenta, generarCobro, pagar, listarMensualidades };