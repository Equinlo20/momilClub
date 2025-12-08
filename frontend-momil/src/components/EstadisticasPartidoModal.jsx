import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import jugadorService from '../services/jugadorService';
import api from '../services/api'; 

const EstadisticasPartidoModal = ({ show, handleClose, partido }) => {
    const [jugadores, setJugadores] = useState([]);
    const [statsExistentes, setStatsExistentes] = useState([]); 
    
    const [formData, setFormData] = useState({
        numIdentJugador: '',
        minutosJugados: 90,
        goles: 0,
        asistencias: 0,
        cardYellow: 0,
        cardRoja: 0
    });

    const [esEdicion, setEsEdicion] = useState(false);

    useEffect(() => {
        if (show && partido) {
            cargarDatosIniciales();
        }
    }, [show, partido]);

    const cargarDatosIniciales = async () => {
        try {
            const listaJugadores = await jugadorService.listarTodos();
            setJugadores(listaJugadores);

            const resStats = await api.get(`/estadisticas/partido/${partido.idPartido}`);
            setStatsExistentes(resStats.data);
            
            limpiarForm();

        } catch (error) {
            console.error("Error cargando datos", error);
        }
    };

    const handlePlayerChange = (e) => {
        const idSeleccionado = e.target.value;
        const statPrevia = statsExistentes.find(s => s.jugador.numIdent === idSeleccionado);

        if (statPrevia) {
            // MODO EDICIÓN
            setFormData({
                numIdentJugador: idSeleccionado,
                minutosJugados: statPrevia.minutosJugados,
                goles: statPrevia.goles,
                asistencias: statPrevia.asistencias,
                // --- CORRECCIÓN AQUÍ: Una sola vez y con el valor correcto ---
                cardYellow: statPrevia.cardYellow,
                cardRoja: statPrevia.cardRoja
            });
            setEsEdicion(true);
            
            const Toast = Swal.mixin({
                toast: true, position: 'top-end', showConfirmButton: false, timer: 2000
            });
            Toast.fire({ icon: 'info', title: 'Cargando datos existentes...' });

        } else {
            // MODO CREACIÓN
            setFormData({
                numIdentJugador: idSeleccionado,
                minutosJugados: 90,
                goles: 0,
                asistencias: 0,
                cardYellow: 0,
                cardRoja: 0
            });
            setEsEdicion(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const limpiarForm = () => {
        setFormData({
            numIdentJugador: '',
            minutosJugados: 90,
            goles: 0,
            asistencias: 0,
            cardYellow: 0,
            cardRoja: 0
        });
        setEsEdicion(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if(!formData.numIdentJugador) {
            Swal.fire('Error', 'Selecciona un jugador', 'warning');
            return;
        }

        try {
            await api.post('/estadisticas/registrar', {
                ...formData,
                idPartido: partido.idPartido,
                minutosJugados: parseInt(formData.minutosJugados),
                goles: parseInt(formData.goles),
                asistencias: parseInt(formData.asistencias),
                cardYellow: parseInt(formData.cardYellow),
                cardRoja: parseInt(formData.cardRoja)
            });

            Swal.fire(
                esEdicion ? 'Actualizado' : 'Registrado', 
                `Estadística ${esEdicion ? 'modificada' : 'guardada'} correctamente`, 
                'success'
            );
            
            const resStats = await api.get(`/estadisticas/partido/${partido.idPartido}`);
            setStatsExistentes(resStats.data);
            
            limpiarForm();

        } catch (error) {
            Swal.fire('Error', 'No se pudo guardar', 'error');
        }
    };

    if (!show || !partido) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className={`modal-header text-white ${esEdicion ? 'bg-info' : 'bg-dark'}`}>
                        <h5 className="modal-title">
                            {esEdicion ? 'Editar Estadísticas' : 'Nuevas Estadísticas'}
                            <small className="d-block fs-6 opacity-75">vs {partido.rival}</small>
                        </h5>
                        <button type="button" className="btn-close btn-close-white" onClick={handleClose}></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="mb-3">
                                <label className="form-label fw-bold">Seleccionar Jugador</label>
                                <select 
                                    name="numIdentJugador" 
                                    className="form-select" 
                                    onChange={handlePlayerChange} 
                                    value={formData.numIdentJugador}
                                    required
                                >
                                    <option value="">-- Elegir Jugador --</option>
                                    {jugadores.map(j => {
                                        const tieneDatos = statsExistentes.some(s => s.jugador.numIdent === j.numIdent);
                                        return (
                                            <option key={j.numIdent} value={j.numIdent}>
                                                {j.nombre} {j.apellido} {tieneDatos ? '✅ (Editable)' : ''}
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>

                            <div className="row g-3">
                                <div className="col-6">
                                    <label className="form-label">⚽ Goles</label>
                                    <input type="number" name="goles" className="form-control" value={formData.goles} onChange={handleChange} min="0"/>
                                </div>
                                <div className="col-6">
                                    <label className="form-label">👟 Asistencias</label>
                                    <input type="number" name="asistencias" className="form-control" value={formData.asistencias} onChange={handleChange} min="0"/>
                                </div>
                                <div className="col-6">
                                    <label className="form-label">🟨 Tarj. Amarillas</label>
                                    <input type="number" name="cardYellow" className="form-control" value={formData.cardYellow} onChange={handleChange} min="0" max="2"/>
                                </div>
                                <div className="col-6">
                                    <label className="form-label">🟥 Tarj. Rojas</label>
                                    <input type="number" name="cardRoja" className="form-control" value={formData.cardRoja} onChange={handleChange} min="0" max="1"/>
                                </div>
                                <div className="col-12">
                                    <label className="form-label">⏱ Minutos Jugados</label>
                                    <input type="number" name="minutosJugados" className="form-control" value={formData.minutosJugados} onChange={handleChange} />
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={handleClose}>Cerrar</button>
                            <button type="submit" className={`btn ${esEdicion ? 'btn-info text-white' : 'btn-primary'}`}>
                                {esEdicion ? 'Actualizar Datos' : 'Guardar Datos'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EstadisticasPartidoModal;