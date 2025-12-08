import { useEffect, useState } from 'react';
import competicionService from '../services/competicionService';
import { FaTrophy, FaCalendarAlt, FaPlus } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import TorneoModal from '../components/TorneoModal'; // <--- 1. IMPORTAR MODAL

const TorneosList = () => {
    const rol = localStorage.getItem('rol');
    const [temporadas, setTemporadas] = useState([]);
    const [loading, setLoading] = useState(true);

    // Estados para el Modal de Torneo
    const [showModal, setShowModal] = useState(false);
    const [selectedTemporadaId, setSelectedTemporadaId] = useState(null);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const data = await competicionService.listarTemporadas();
            setTemporadas(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const handleNuevaTemporada = async () => {
        const { value: nombre } = await Swal.fire({
            title: 'Nueva Temporada',
            input: 'text',
            inputLabel: 'Nombre del año (ej: 2026)',
            showCancelButton: true
        });

        if (nombre) {
            try {
                await competicionService.crearTemporada({
                    nombre,
                    fechaInicio: `${nombre}-01-01`,
                    fechaFin: `${nombre}-12-31`
                });
                Swal.fire('Creada', 'Temporada registrada', 'success');
                cargarDatos();
            } catch (e) {
                Swal.fire('Error', 'No se pudo crear', 'error');
            }
        }
    };

    // Función para abrir el modal sabiendo en qué temporada estamos
    const handleAbrirModalTorneo = (idTemporada) => {
        setSelectedTemporadaId(idTemporada);
        setShowModal(true);
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Competiciones</h2>

                {/* SOLO ENTRENADOR */}
                {rol === 'ENTRENADOR' && (
                    <button className="btn btn-success" onClick={handleNuevaTemporada}>
                        <FaPlus className="me-2" /> Nueva Temporada
                    </button>
                )}
            </div>

            {loading ? (
                <div className="text-center">Cargando competiciones...</div>
            ) : (
                <div className="row">
                    {temporadas.map((temp) => (
                        <div key={temp.idTemporada} className="col-12 mb-4">
                            <div className="card shadow border-primary">
                                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                                    <h4 className="mb-0 fw-bold">{temp.nombre}</h4>
                                    <span className="badge bg-light text-primary">{temp.estado}</span>
                                </div>
                                <div className="card-body">
                                    <h5 className="card-title text-muted mb-3">Torneos Activos:</h5>

                                    {temp.torneos && temp.torneos.length > 0 ? (
                                        <div className="list-group">
                                            {temp.torneos.map((torneo) => (
                                                <div key={torneo.idTorneo} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <FaTrophy className="text-warning me-2" />
                                                        <strong>{torneo.nombreTorneo}</strong>
                                                    </div>
                                                    <div>
                                                        <small className="text-muted me-3">
                                                            <FaCalendarAlt className="me-1" />
                                                            {torneo.fechaInicio} - {torneo.fechaFin}
                                                        </small>
                                                        <Link
                                                            to={`/dashboard/torneos/${torneo.idTorneo}/partidos`}
                                                            className="btn btn-sm btn-outline-primary"
                                                        >
                                                            Ver Partidos
                                                        </Link>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-muted fst-italic">No hay torneos registrados en esta temporada.</p>
                                    )}

                                    {/* BOTÓN NUEVO TORNEO: SOLO ENTRENADOR */}
                                    {rol === 'ENTRENADOR' && (
                                        <button
                                            className="btn btn-outline-secondary mt-3 w-100"
                                            onClick={() => handleAbrirModalTorneo(temp.idTemporada)}
                                        >
                                            <FaPlus className="me-1" /> Agregar Nuevo Torneo
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* MODAL DE TORNEO */}
            <TorneoModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                idTemporada={selectedTemporadaId}
                recargarLista={cargarDatos}
            />
        </div>
    );
};

export default TorneosList;