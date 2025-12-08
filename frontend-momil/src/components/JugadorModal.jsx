import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import jugadorService from '../services/jugadorService';

const JugadorModal = ({ show, handleClose, recargarLista, jugadorEditar }) => {
    
    // Estado inicial vacío
    const initialState = {
        numIdent: '',
        nombre: '',
        apellido: '',
        fechaNacimiento: '',
        telefono: '',
        direccion: '',
        peso: '',
        altura: '',
        dorsal: '',
        posicion: 'Delantero',
        genero: 'M'
    };

    const [formData, setFormData] = useState(initialState);

    // CADA VEZ QUE SE ABRE EL MODAL: Revisar si es para editar o crear
    useEffect(() => {
        if (jugadorEditar) {
            // Si viene un jugador para editar, llenamos el formulario
            setFormData(jugadorEditar);
        } else {
            // Si es nuevo, limpiamos
            setFormData(initialState);
        }
    }, [jugadorEditar, show]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (jugadorEditar) {
                // MODO EDICIÓN
                await jugadorService.actualizar(jugadorEditar.numIdent, formData);
                Swal.fire('Actualizado', 'Datos del jugador actualizados.', 'success');
            } else {
                // MODO CREACIÓN
                await jugadorService.crear(formData);
                Swal.fire('Registrado', 'Jugador creado correctamente.', 'success');
            }
            
            handleClose();
            recargarLista();
            setFormData(initialState);
            
        } catch (error) {
            Swal.fire('Error', 'No se pudo guardar los cambios.', 'error');
        }
    };

    if (!show) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className={`modal-header text-white ${jugadorEditar ? 'bg-warning' : 'bg-primary'}`}>
                        <h5 className="modal-title">
                            {jugadorEditar ? 'Editar Jugador' : 'Registrar Nuevo Jugador'}
                        </h5>
                        <button type="button" className="btn-close btn-close-white" onClick={handleClose}></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="row g-3">
                                {/* Cédula: Solo lectura si estamos editando (no se debe cambiar el ID) */}
                                <div className="col-md-4">
                                    <label className="form-label">Cédula / TI</label>
                                    <input 
                                        type="text" 
                                        name="numIdent" 
                                        className="form-control" 
                                        value={formData.numIdent} 
                                        onChange={handleChange} 
                                        required 
                                        disabled={!!jugadorEditar} // Bloqueado si editas
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">Nombre</label>
                                    <input type="text" name="nombre" className="form-control" value={formData.nombre} onChange={handleChange} required />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">Apellido</label>
                                    <input type="text" name="apellido" className="form-control" value={formData.apellido} onChange={handleChange} required />
                                </div>
                                
                                <div className="col-md-6">
                                    <label className="form-label">Fecha Nacimiento</label>
                                    <input type="date" name="fechaNacimiento" className="form-control" value={formData.fechaNacimiento} onChange={handleChange} required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Teléfono</label>
                                    <input type="text" name="telefono" className="form-control" value={formData.telefono} onChange={handleChange} />
                                </div>

                                <div className="col-md-3">
                                    <label className="form-label">Peso (kg)</label>
                                    <input type="number" step="0.1" name="peso" className="form-control" value={formData.peso} onChange={handleChange} />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Altura (m)</label>
                                    <input type="number" step="0.01" name="altura" className="form-control" value={formData.altura} onChange={handleChange} />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Dorsal (#)</label>
                                    <input type="number" name="dorsal" className="form-control" value={formData.dorsal} onChange={handleChange} />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Posición</label>
                                    <select name="posicion" className="form-select" value={formData.posicion} onChange={handleChange}>
                                        <option value="Portero">Portero</option>
                                        <option value="Defensa">Defensa</option>
                                        <option value="Volante">Volante</option>
                                        <option value="Delantero">Delantero</option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <label className="form-label">Dirección</label>
                                    <input type="text" name="direccion" className="form-control" value={formData.direccion} onChange={handleChange} />
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={handleClose}>Cancelar</button>
                            <button type="submit" className={`btn ${jugadorEditar ? 'btn-warning' : 'btn-primary'}`}>
                                {jugadorEditar ? 'Actualizar Datos' : 'Guardar Jugador'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default JugadorModal;