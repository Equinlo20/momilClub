import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import personalService from '../services/personalService';

const PersonalModal = ({ show, handleClose, tipo, recargarLista, personaEditar }) => {
    
    // Estado inicial
    const initialState = {
        numIdent: '',
        nombre: '',
        apellido: '',
        fechaNacimiento: '',
        telefono: '',
        direccion: '',
        labor: '',
        parentesco: '',
        idHijo: '' 
    };

    const [formData, setFormData] = useState(initialState);

    // EFECTO: Si llega alguien para editar, llenamos el form
    useEffect(() => {
        if (personaEditar) {
            setFormData({
                ...initialState, // Base vacía
                ...personaEditar, // Sobrescribimos con los datos que llegan
                // Ajustes específicos si es necesario
                idHijo: '' // Al editar no pedimos vincular hijo de nuevo para simplificar
            });
        } else {
            setFormData(initialState);
        }
    }, [personaEditar, show]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (tipo === 'asistente') {
                if (personaEditar) {
                    await personalService.actualizarAsistente(personaEditar.numIdent, formData);
                    Swal.fire('Actualizado', 'Datos del asistente actualizados.', 'success');
                } else {
                    await personalService.crearAsistente(formData);
                    Swal.fire('Registrado', 'Asistente creado con éxito.', 'success');
                }
            } else {
                // Acudiente
                if (personaEditar) {
                    await personalService.actualizarAcudiente(personaEditar.numIdent, formData);
                    Swal.fire('Actualizado', 'Datos del acudiente actualizados.', 'success');
                } else {
                    const datosAcudiente = { ...formData, idJugadoresACargo: formData.idHijo ? [formData.idHijo] : [] };
                    await personalService.crearAcudiente(datosAcudiente);
                    Swal.fire('Registrado', 'Acudiente creado con éxito.', 'success');
                }
            }

            setFormData(initialState);
            handleClose();
            recargarLista();
            
        } catch (error) {
            Swal.fire('Error', 'No se pudo guardar la información.', 'error');
        }
    };

    if (!show) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className={`modal-header text-white ${personaEditar ? 'bg-warning' : 'bg-primary'}`}>
                        <h5 className="modal-title text-capitalize">
                            {personaEditar ? 'Editar' : 'Nuevo'} {tipo}
                        </h5>
                        <button type="button" className="btn-close btn-close-white" onClick={handleClose}></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="row g-3">
                                <div className="col-6">
                                    <label className="form-label">Cédula</label>
                                    <input 
                                        type="text" 
                                        name="numIdent" 
                                        className="form-control" 
                                        value={formData.numIdent}
                                        onChange={handleChange} 
                                        required 
                                        disabled={!!personaEditar} // No se puede cambiar ID al editar
                                    />
                                </div>
                                <div className="col-6">
                                    <label className="form-label">Fecha Nacimiento</label>
                                    <input type="date" name="fechaNacimiento" className="form-control" value={formData.fechaNacimiento} onChange={handleChange} required />
                                </div>
                                <div className="col-6">
                                    <label className="form-label">Nombre</label>
                                    <input type="text" name="nombre" className="form-control" value={formData.nombre} onChange={handleChange} required />
                                </div>
                                <div className="col-6">
                                    <label className="form-label">Apellido</label>
                                    <input type="text" name="apellido" className="form-control" value={formData.apellido} onChange={handleChange} required />
                                </div>
                                <div className="col-6">
                                    <label className="form-label">Teléfono</label>
                                    <input type="text" name="telefono" className="form-control" value={formData.telefono} onChange={handleChange} />
                                </div>
                                <div className="col-6">
                                    <label className="form-label">Dirección</label>
                                    <input type="text" name="direccion" className="form-control" value={formData.direccion} onChange={handleChange} />
                                </div>

                                {tipo === 'asistente' ? (
                                    <div className="col-12">
                                        <label className="form-label fw-bold">Labor / Cargo</label>
                                        <input type="text" name="labor" className="form-control" value={formData.labor} onChange={handleChange} required />
                                    </div>
                                ) : (
                                    <>
                                        <div className="col-6">
                                            <label className="form-label fw-bold">Parentesco</label>
                                            <select name="parentesco" className="form-select" value={formData.parentesco} onChange={handleChange} required>
                                                <option value="">Seleccione...</option>
                                                <option value="Padre">Padre</option>
                                                <option value="Madre">Madre</option>
                                                <option value="Abuelo/a">Abuelo/a</option>
                                                <option value="Tio/a">Tío/a</option>
                                                <option value="Otro">Otro</option>
                                            </select>
                                        </div>
                                        {/* Solo mostramos input de hijo al CREAR, no al editar */}
                                        {!personaEditar && (
                                            <div className="col-6">
                                                <label className="form-label fw-bold">Cédula del Hijo</label>
                                                <input type="text" name="idHijo" className="form-control" placeholder="ID del Jugador" onChange={handleChange} required />
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={handleClose}>Cancelar</button>
                            <button type="submit" className={`btn ${personaEditar ? 'btn-warning' : 'btn-primary'}`}>
                                {personaEditar ? 'Actualizar' : 'Guardar'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PersonalModal;