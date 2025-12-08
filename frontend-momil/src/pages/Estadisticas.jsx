import { useEffect, useState } from 'react';
import api from '../services/api';
import personalService from '../services/personalService';
import { jwtDecode } from "jwt-decode";
import { FaFutbol, FaMedal, FaClock, FaEdit } from 'react-icons/fa';
import HistorialJugadorModal from '../components/HistorialJugadorModal';

const Estadisticas = () => {
    const [stats, setStats] = useState([]);
    
    // Estados para el modal de historial
    const [showModal, setShowModal] = useState(false);
    const [jugadorSeleccionado, setJugadorSeleccionado] = useState(null);

    // 1. Obtener datos del usuario logueado
    const token = localStorage.getItem('token');
    const rol = localStorage.getItem('rol');
    let usuarioId = '';

    if (token) {
        const decoded = jwtDecode(token);
        usuarioId = decoded.sub; // La cédula del usuario
    }

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            // A. Traer ranking global del Backend
            const resStats = await api.get('/estadisticas/ranking');
            
            // B. Formatear los datos
            let data = resStats.data.map(item => ({
                jugador: item[0],
                goles: item[1] || 0,
                asistencias: item[2] || 0,
                amarillas: item[3] || 0,
                rojas: item[4] || 0,
                minutos: item[5] || 0
            }));

            // C. FILTRADO: Si es ACUDIENTE, mostramos solo sus hijos
            if (rol === 'ACUDIENTE') {
                const listaAcudientes = await personalService.listarAcudientes();
                const yo = listaAcudientes.find(a => a.numIdent === usuarioId);
                
                if (yo && yo.jugadoresACargo) {
                    const misHijosIds = yo.jugadoresACargo.map(h => h.numIdent);
                    data = data.filter(stat => misHijosIds.includes(stat.jugador.numIdent));
                } else {
                    data = [];
                }
            }

            setStats(data);
        } catch (error) {
            console.error("Error cargando estadísticas", error);
        }
    };

    // Función para abrir el modal de historial
    const handleVerDetalle = (jugador) => {
        setJugadorSeleccionado(jugador);
        setShowModal(true);
    };

    return (
        <div>
            {/* Título Dinámico */}
            <h2>{rol === 'ACUDIENTE' ? 'Rendimiento de mis Jugadores' : 'Centro de Estadísticas Global'}</h2>
            
            <div className="row mt-4">
                <div className="col-12">
                    <div className="card shadow">
                        <div className="card-header bg-dark text-white fw-bold d-flex align-items-center">
                            <FaFutbol className="me-2"/> Rendimiento General
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover table-striped mb-0 text-center align-middle">
                                    <thead className="bg-light">
                                        <tr>
                                            <th>#</th>
                                            <th className="text-start">Jugador</th>
                                            <th>Cat.</th>
                                            <th title="Goles" className="bg-success text-white">Goles ⚽</th>
                                            <th title="Asistencias">Asist. 👟</th>
                                            <th title="Tarjetas Amarillas" className="text-warning">🟨</th>
                                            <th title="Tarjetas Rojas" className="text-danger">🟥</th>
                                            <th title="Minutos Jugados"><FaClock/> Min</th>
                                            {/* Columna Acción solo para Admins/Técnicos */}
                                            {rol !== 'ACUDIENTE' && <th>Acción</th>}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.map((item, index) => (
                                            <tr key={index}>
                                                <td>
                                                    {/* Medallas solo si NO es vista de padre */}
                                                    {rol !== 'ACUDIENTE' && index === 0 && <FaMedal className="text-warning fs-4"/>} 
                                                    {rol !== 'ACUDIENTE' && index === 1 && <FaMedal className="text-secondary fs-4"/>}
                                                    {rol !== 'ACUDIENTE' && index === 2 && <FaMedal className="text-danger fs-4"/>}
                                                    {(rol === 'ACUDIENTE' || index > 2) && <span className="badge bg-light text-dark rounded-circle border">{index + 1}</span>}
                                                </td>
                                                <td className="text-start">
                                                    <div className="fw-bold">{item.jugador.nombre} {item.jugador.apellido}</div>
                                                    <small className="text-muted">{item.jugador.posicion}</small>
                                                </td>
                                                <td>
                                                    <span className="badge bg-info text-dark">
                                                        {item.jugador.categoria ? item.jugador.categoria.nombre : 'Sin Cat.'}
                                                    </span>
                                                </td>
                                                
                                                <td className="fw-bold fs-5 bg-success text-white bg-opacity-75">
                                                    {item.goles}
                                                </td>
                                                
                                                <td className="fw-bold text-secondary">{item.asistencias}</td>
                                                <td className="fw-bold">{item.amarillas}</td>
                                                <td className="fw-bold">{item.rojas}</td>
                                                <td className="text-muted small">{item.minutos}'</td>

                                                {/* BOTÓN EDITAR (Solo si no es acudiente) */}
                                                {rol !== 'ACUDIENTE' && (
                                                    <td>
                                                        <button 
                                                            className="btn btn-sm btn-outline-primary"
                                                            onClick={() => handleVerDetalle(item.jugador)}
                                                            title="Ver Historial y Editar"
                                                        >
                                                            <FaEdit />
                                                        </button>
                                                    </td>
                                                )}
                                            </tr>
                                        ))}
                                        {stats.length === 0 && (
                                            <tr><td colSpan="9" className="py-4 text-muted">
                                                {rol === 'ACUDIENTE' 
                                                    ? 'Tus jugadores a cargo aún no tienen estadísticas registradas.' 
                                                    : 'Aún no hay estadísticas registradas en el sistema.'}
                                            </td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* MODAL DE HISTORIAL */}
            <HistorialJugadorModal 
                show={showModal}
                handleClose={() => setShowModal(false)}
                jugador={jugadorSeleccionado}
                recargarRanking={cargarDatos}
            />
        </div>
    );
};

export default Estadisticas;