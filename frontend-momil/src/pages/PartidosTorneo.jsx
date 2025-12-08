import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import partidoService from '../services/partidoService';
import Swal from 'sweetalert2';
import PartidoModal from '../components/PartidoModal'; // <--- 1. IMPORTAR MODAL
import EstadisticasPartidoModal from '../components/EstadisticasPartidoModal';
import { FaCalendarPlus, FaEdit, FaArrowLeft, FaChartBar } from 'react-icons/fa';

const PartidosTorneo = () => {
    const { idTorneo } = useParams();
    const navigate = useNavigate();
    const [partidos, setPartidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [showModal, setShowModal] = useState(false); // <--- 2. ESTADO DEL MODAL
    const [showStatsModal, setShowStatsModal] = useState(false);
    const [selectedPartido, setSelectedPartido] = useState(null);
    const rol = localStorage.getItem('rol');
    const esAdminOTecnico = rol === 'ENTRENADOR' || rol === 'ASISTENTE';

    useEffect(() => {
        cargarPartidos();
    }, [idTorneo]);

    const cargarPartidos = async () => {
        try {
            const data = await partidoService.listarPorTorneo(idTorneo);
            setPartidos(data);
            setCargando(false);
        } catch (error) {
            console.error(error);
            setCargando(false);
        }
    };

    const handleOpenStats = (partido) => {
        setSelectedPartido(partido);
        setShowStatsModal(true);
    };

    const handleResultado = async (partido) => {
        const { value: formValues } = await Swal.fire({
            title: 'Registrar Marcador Final',
            html:
                `<div class="mb-2">Rival: <b>${partido.rival}</b></div>` +
                '<label>Goles Momil</label>' +
                '<input id="swal-goles-favor" type="number" min="0" class="swal2-input" placeholder="0">' +
                '<label>Goles Rival</label>' +
                '<input id="swal-goles-contra" type="number" min="0" class="swal2-input" placeholder="0">',
            focusConfirm: false,
            showCancelButton: true, // Importante para poder arrepentirse
            preConfirm: () => {
                const golesFavor = document.getElementById('swal-goles-favor').value;
                const golesContra = document.getElementById('swal-goles-contra').value;

                // VALIDACIÓN: Si están vacíos, mostrar error y no cerrar
                if (!golesFavor || !golesContra) {
                    Swal.showValidationMessage('⚠️ Debes ingresar el marcador de ambos equipos (pon 0 si no hubo goles)');
                    return false;
                }

                return {
                    golesFavor: parseInt(golesFavor),
                    golesContra: parseInt(golesContra)
                };
            }
        });

        if (formValues) {
            try {
                await partidoService.registrarResultado(partido.idPartido, formValues);
                Swal.fire('Actualizado', `Marcador: ${formValues.golesFavor} - ${formValues.golesContra}`, 'success');
                cargarPartidos();
            } catch (error) {
                Swal.fire('Error', 'No se pudo guardar el resultado', 'error');
            }
        }
    };

    return (
        <div>
            <div className="d-flex align-items-center mb-4">
                <button className="btn btn-outline-secondary me-3" onClick={() => navigate('/dashboard/torneos')}>
                    <FaArrowLeft /> Volver
                </button>
                <h2>Calendario de Partidos</h2>
            </div>

            <div className="card shadow-sm">
                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 text-primary">Listado de Encuentros</h5>

                    {/* SOLO SI ES ADMIN O TÉCNICO SE MUESTRA EL BOTÓN */}
                    {esAdminOTecnico && (
                        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
                            <FaCalendarPlus className="me-2" /> Programar Partido
                        </button>
                    )}
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0 align-middle text-center">
                            <thead className="table-light">
                                <tr>
                                    <th>Fecha / Hora</th>
                                    <th>Categoría</th>
                                    <th>Rival</th>
                                    <th>Lugar</th>
                                    <th>Marcador</th>
                                    <th>Estado</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cargando ? (
                                    <tr><td colSpan="7">Cargando calendario...</td></tr>
                                ) : partidos.map((p) => (
                                    <tr key={p.idPartido}>
                                        <td>
                                            <div className="fw-bold">{p.fecha}</div>
                                            <small className="text-muted">{p.hora}</small>
                                        </td>
                                        <td><span className="badge bg-info text-dark">{p.categoria.nombre}</span></td>
                                        <td className="fw-bold text-start ps-4">vs {p.rival}</td>
                                        <td><small>{p.lugar}</small></td>
                                        {/* Columna Marcador */}
                                        <td>
                                            {p.estado === 'Finalizado' ? (
                                                <span className="badge bg-dark fs-6">
                                                    {p.golesFavor} - {p.golesContra}
                                                </span>
                                            ) : (
                                                <span className="text-muted">- vs -</span>
                                            )}
                                        </td>

                                        {/* Columna Estado */}
                                        <td>
                                            {p.estado === 'Finalizado'
                                                ? <span className="badge bg-success">Finalizado</span>
                                                : <span className="badge bg-warning text-dark">Programado</span>
                                            }
                                        </td>

                                        {/* Columna Acciones */}
                                        <td>
                                            {/* Botón Resultado: Solo Admin/Tecnico y si no ha finalizado */}
                                            {esAdminOTecnico && p.estado !== 'Finalizado' && (
                                                <button
                                                    className="btn btn-sm btn-outline-success me-1"
                                                    onClick={() => handleResultado(p)}
                                                    title="Registrar Resultado"
                                                >
                                                    <FaEdit />
                                                </button>
                                            )}

                                            {/* Botón Estadísticas: Solo Admin/Tecnico */}
                                            {esAdminOTecnico && (
                                                <button
                                                    className="btn btn-sm btn-outline-info"
                                                    onClick={() => handleOpenStats(p)}
                                                    title="Registrar Goles/Tarjetas"
                                                >
                                                    <FaChartBar />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {!cargando && partidos.length === 0 && (
                                    <tr><td colSpan="7" className="text-muted py-4">No hay partidos programados en este torneo.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* 4. RENDERIZAR EL MODAL DE PROGRAMACIÓN (Ya lo tenías) */}
            <PartidoModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                idTorneo={idTorneo}
                recargarLista={cargarPartidos}
            />

            {/* --- PEGA ESTO AQUÍ DEBAJO --- */}
            {/* 5. NUEVO MODAL DE ESTADÍSTICAS */}
            <EstadisticasPartidoModal
                show={showStatsModal}
                handleClose={() => setShowStatsModal(false)}
                partido={selectedPartido}
            />
            {/* ----------------------------- */}

        </div>
    );
};

export default PartidosTorneo;

