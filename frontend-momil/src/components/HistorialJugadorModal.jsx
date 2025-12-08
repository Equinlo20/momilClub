import { useState, useEffect } from 'react';
import api from '../services/api';
import Swal from 'sweetalert2';
import { FaEdit, FaCalendarAlt } from 'react-icons/fa';

const HistorialJugadorModal = ({ show, handleClose, jugador, recargarRanking }) => {
    const [historial, setHistorial] = useState([]);

    useEffect(() => {
        if (show && jugador) {
            cargarHistorial();
        }
    }, [show, jugador]);

    const cargarHistorial = async () => {
        try {
            const res = await api.get(`/estadisticas/jugador/${jugador.numIdent}`);
            setHistorial(res.data);
        } catch (error) {
            console.error("Error cargando historial", error);
        }
    };

    const handleEditarPartido = async (stat) => {
        // Usamos SweetAlert con Inputs para editar rápido
        const { value: formValues } = await Swal.fire({
            title: `Editar vs ${stat.partido.rival}`,
            html:
                `<label>Goles</label><input id="swal-goles" type="number" class="swal2-input" value="${stat.goles}">` +
                `<label>Asistencias</label><input id="swal-asist" type="number" class="swal2-input" value="${stat.asistencias}">` +
                `<label>Amarillas</label><input id="swal-ama" type="number" class="swal2-input" value="${stat.cardYellow}">` +
                `<label>Rojas</label><input id="swal-roj" type="number" class="swal2-input" value="${stat.cardRoja}">`,
            focusConfirm: false,
            showCancelButton: true,
            preConfirm: () => {
                return {
                    goles: document.getElementById('swal-goles').value,
                    asistencias: document.getElementById('swal-asist').value,
                    cardYellow: document.getElementById('swal-ama').value,
                    cardRoja: document.getElementById('swal-roj').value,
                    // Datos obligatorios para que el backend sepa qué actualizar
                    numIdentJugador: jugador.numIdent,
                    idPartido: stat.partido.idPartido,
                    minutosJugados: stat.minutosJugados // Mantenemos los minutos igual por simplicidad
                };
            }
        });

        if (formValues) {
            try {
                // Reutilizamos el endpoint inteligente que creamos antes
                await api.post('/estadisticas/registrar', formValues);
                Swal.fire('Actualizado', 'Estadística corregida', 'success');
                cargarHistorial(); // Recargamos la lista interna
                recargarRanking(); // Recargamos la tabla grande de atrás
            } catch (error) {
                Swal.fire('Error', 'No se pudo actualizar', 'error');
            }
        }
    };

    if (!show || !jugador) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header bg-dark text-white">
                        <h5 className="modal-title">Historial: {jugador.nombre} {jugador.apellido}</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={handleClose}></button>
                    </div>
                    <div className="modal-body">
                        <table className="table table-sm table-hover text-center align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Fecha</th>
                                    <th>Rival</th>
                                    <th>Goles</th>
                                    <th>Asist.</th>
                                    <th>Tarj.</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {historial.map(stat => (
                                    <tr key={stat.idEstadistica}>
                                        <td><small>{stat.partido.fecha}</small></td>
                                        <td className="fw-bold">{stat.partido.rival}</td>
                                        <td className="text-success fw-bold">{stat.goles}</td>
                                        <td>{stat.asistencias}</td>
                                        <td>
                                            {stat.cardYellow > 0 && <span className="badge bg-warning text-dark me-1">{stat.cardYellow}</span>}
                                            {stat.cardRoja > 0 && <span className="badge bg-danger">{stat.cardRoja}</span>}
                                            {stat.cardYellow === 0 && stat.cardRoja === 0 && <span className="text-muted">-</span>}
                                        </td>
                                        <td>
                                            <button className="btn btn-sm btn-outline-primary" onClick={() => handleEditarPartido(stat)}>
                                                <FaEdit /> Editar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {historial.length === 0 && <p className="text-center text-muted">No hay partidos jugados.</p>}
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={handleClose}>Cerrar</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HistorialJugadorModal;