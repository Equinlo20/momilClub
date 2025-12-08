import { useEffect, useState } from 'react';
import jugadorService from '../services/jugadorService';
import { FaPlus, FaSearch, FaEdit, FaTrash } from 'react-icons/fa';
import JugadorModal from '../components/JugadorModal';
import Swal from 'sweetalert2';
import CarnetGenerator from '../components/CarnetGenerator';

const JugadoresList = () => {
    const [jugadores, setJugadores] = useState([]);
    const [cargando, setCargando] = useState(true);

    // Estados del Modal
    const [showModal, setShowModal] = useState(false);
    const [jugadorEditar, setJugadorEditar] = useState(null); // Aquí guardamos al jugador que vamos a editar

    // Obtener rol para seguridad (solo Entrenador puede borrar)
    const rol = localStorage.getItem('rol');

    useEffect(() => {
        cargarJugadores();
    }, []);

    const cargarJugadores = async () => {
        try {
            const data = await jugadorService.listarTodos();
            setJugadores(data);
            setCargando(false);
        } catch (error) {
            console.error("Error cargando jugadores", error);
            setCargando(false);
        }
    };

    // --- ABRIR MODAL PARA CREAR ---
    const handleCrear = () => {
        setJugadorEditar(null); // Limpiamos para que el modal sepa que es NUEVO
        setShowModal(true);
    };

    // --- ABRIR MODAL PARA EDITAR ---
    const handleEditar = (jugador) => {
        setJugadorEditar(jugador); // Le pasamos los datos al modal
        setShowModal(true);
    };

    // --- ELIMINAR JUGADOR ---
    const handleEliminar = async (id) => {
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: "No podrás revertir esto. Se borrará el jugador.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Sí, eliminar'
        });

        if (result.isConfirmed) {
            try {
                await jugadorService.eliminar(id);
                Swal.fire('Eliminado', 'El jugador ha sido eliminado.', 'success');
                cargarJugadores();
            } catch (error) {
                Swal.fire('Error', 'No se puede eliminar (quizás tiene pagos o partidos asociados).', 'error');
            }
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Gestión de Jugadores</h2>
                <button className="btn btn-primary" onClick={handleCrear}>
                    <FaPlus className="me-2" /> Nuevo Jugador
                </button>
            </div>

            <div className="card shadow-sm">
                <div className="card-body">
                    <div className="mb-3 input-group" style={{ maxWidth: '300px' }}>
                        <span className="input-group-text bg-white"><FaSearch /></span>
                        <input type="text" className="form-control border-start-0" placeholder="Buscar por nombre..." />
                    </div>

                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Nombre</th>
                                    <th>Categoría</th>
                                    <th>Posición</th>
                                    <th>Dorsal</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cargando ? (
                                    <tr><td colSpan="5" className="text-center">Cargando datos...</td></tr>
                                ) : jugadores.map((j) => (
                                    <tr key={j.numIdent}>
                                        <td>
                                            <div className="fw-bold">{j.nombre} {j.apellido}</div>
                                            <small className="text-muted">ID: {j.numIdent}</small>
                                        </td>
                                        <td>
                                            <span className="badge bg-info text-dark">
                                                {j.categoria ? j.categoria.nombre : 'Sin Cat.'}
                                            </span>
                                        </td>
                                        <td>{j.posicion}</td>
                                        <td>#{j.dorsal}</td>
                                        
                                        {/* COLUMNA ACCIONES CORREGIDA */}
                                        <td>
                                            <div className="d-flex align-items-center">
                                                {/* BOTÓN EDITAR */}
                                                <button
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                    title="Editar"
                                                    onClick={() => handleEditar(j)}
                                                >
                                                    <FaEdit />
                                                </button>

                                                {/* BOTÓN DE CARNET (Solo para Admin/Entrenador) */}
                                                {rol === 'ENTRENADOR' && (
                                                    <span className="me-2">
                                                        <CarnetGenerator jugador={j} />
                                                    </span>
                                                )}

                                                {/* BOTÓN ELIMINAR (Solo Admin) */}
                                                {rol === 'ENTRENADOR' && (
                                                    <button
                                                        className="btn btn-sm btn-outline-danger"
                                                        title="Eliminar"
                                                        onClick={() => handleEliminar(j.numIdent)}
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {!cargando && jugadores.length === 0 && (
                                    <tr><td colSpan="5" className="text-center text-muted">No hay jugadores registrados</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* MODAL INTELIGENTE (Sirve para Crear y Editar) */}
            <JugadorModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                recargarLista={cargarJugadores}
                jugadorEditar={jugadorEditar} // <--- Le pasamos el jugador seleccionado
            />
        </div>
    );
};

export default JugadoresList;