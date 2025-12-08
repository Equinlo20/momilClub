import { useEffect, useState } from 'react';
import personalService from '../services/personalService';
import { FaUserTie, FaUsers, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import PersonalModal from '../components/PersonalModal';
import Swal from 'sweetalert2';

const PersonalList = () => {
    const [activeTab, setActiveTab] = useState('asistente');
    const [asistentes, setAsistentes] = useState([]);
    const [acudientes, setAcudientes] = useState([]);
    
    // Estados Modal y Edición
    const [showModal, setShowModal] = useState(false);
    const [personaEditar, setPersonaEditar] = useState(null);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        const dataAsis = await personalService.listarAsistentes();
        const dataAcud = await personalService.listarAcudientes();
        setAsistentes(dataAsis);
        setAcudientes(dataAcud);
    };

    const handleCrear = () => {
        setPersonaEditar(null);
        setShowModal(true);
    };

    const handleEditar = (persona) => {
        setPersonaEditar(persona);
        setShowModal(true);
    };

    const handleEliminar = async (id, tipo) => {
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: "Se eliminará del sistema.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar'
        });

        if (result.isConfirmed) {
            try {
                if (tipo === 'asistente') {
                    await personalService.eliminarAsistente(id);
                } else {
                    await personalService.eliminarAcudiente(id);
                }
                Swal.fire('Eliminado', 'Registro borrado.', 'success');
                cargarDatos();
            } catch (error) {
                Swal.fire('Error', 'No se pudo eliminar.', 'error');
            }
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Gestión de Personal y Padres</h2>
                <button className="btn btn-primary" onClick={handleCrear}>
                    <FaPlus className="me-2" /> 
                    {activeTab === 'asistente' ? 'Nuevo Asistente' : 'Nuevo Acudiente'}
                </button>
            </div>
            
            <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                    <button 
                        className={`nav-link ${activeTab === 'asistente' ? 'active' : ''}`}
                        onClick={() => setActiveTab('asistente')}
                    >
                        <FaUserTie className="me-2"/> Staff Técnico
                    </button>
                </li>
                <li className="nav-item">
                    <button 
                        className={`nav-link ${activeTab === 'acudiente' ? 'active' : ''}`}
                        onClick={() => setActiveTab('acudiente')}
                    >
                        <FaUsers className="me-2"/> Acudientes
                    </button>
                </li>
            </ul>

            {/* TABLA ASISTENTES */}
            {activeTab === 'asistente' && (
                <div className="card shadow-sm">
                    <div className="card-body">
                        <table className="table table-hover align-middle">
                            <thead className="table-light"><tr><th>Nombre</th><th>Labor</th><th>Teléfono</th><th>Acciones</th></tr></thead>
                            <tbody>
                                {asistentes.map(a => (
                                    <tr key={a.numIdent}>
                                        <td>
                                            <div className="fw-bold">{a.nombre} {a.apellido}</div>
                                            <small className="text-muted">ID: {a.numIdent}</small>
                                        </td>
                                        <td><span className="badge bg-secondary">{a.labor}</span></td>
                                        <td>{a.telefono}</td>
                                        <td>
                                            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEditar(a)}>
                                                <FaEdit />
                                            </button>
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleEliminar(a.numIdent, 'asistente')}>
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* TABLA ACUDIENTES */}
            {activeTab === 'acudiente' && (
                <div className="card shadow-sm">
                    <div className="card-body">
                        <table className="table table-hover align-middle">
                            <thead className="table-light"><tr><th>Nombre</th><th>Parentesco</th><th>Hijos</th><th>Teléfono</th><th>Acciones</th></tr></thead>
                            <tbody>
                                {acudientes.map(a => (
                                    <tr key={a.numIdent}>
                                        <td>
                                            <div className="fw-bold">{a.nombre} {a.apellido}</div>
                                            <small className="text-muted">ID: {a.numIdent}</small>
                                        </td>
                                        <td>{a.parentesco}</td>
                                        <td>
                                            {a.jugadoresACargo && a.jugadoresACargo.map(j => (
                                                <span key={j.numIdent} className="badge bg-info text-dark me-1">
                                                    {j.nombre}
                                                </span>
                                            ))}
                                        </td>
                                        <td>{a.telefono}</td>
                                        <td>
                                            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEditar(a)}>
                                                <FaEdit />
                                            </button>
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleEliminar(a.numIdent, 'acudiente')}>
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <PersonalModal 
                show={showModal} 
                handleClose={() => setShowModal(false)}
                tipo={activeTab}
                recargarLista={cargarDatos}
                personaEditar={personaEditar} // Pasamos los datos para editar
            />
        </div>
    );
};

export default PersonalList;