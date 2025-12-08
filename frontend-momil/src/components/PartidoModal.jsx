import { useState } from 'react';
import Swal from 'sweetalert2';
import partidoService from '../services/partidoService';

const PartidoModal = ({ show, handleClose, idTorneo, recargarLista }) => {
    
    // Estado inicial
    const initialState = {
        fecha: '',
        hora: '',
        rival: '',
        lugar: '',
        idCategoria: '1' // Por defecto Sub 8
    };

    const [formData, setFormData] = useState(initialState);

    // Lista manual de categorías (coincide con DataInitializer de Java)
    const categorias = [
        { id: 1, nombre: 'Sub 8' },
        { id: 2, nombre: 'Sub 10' },
        { id: 3, nombre: 'Sub 12' },
        { id: 4, nombre: 'Sub 14' },
        { id: 5, nombre: 'Sub 16' },
        { id: 6, nombre: 'Sub 18' }
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Enviamos los datos al backend
            await partidoService.programar({
                ...formData,
                idTorneo: idTorneo, // Le pegamos el ID del torneo actual
                idCategoria: parseInt(formData.idCategoria)
            });

            Swal.fire('Programado', 'El partido ha sido agendado.', 'success');
            
            setFormData(initialState);
            handleClose();
            recargarLista(); // Refrescar la tabla de atrás
            
        } catch (error) {
            Swal.fire('Error', 'No se pudo programar el partido.', 'error');
        }
    };

    if (!show) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header bg-success text-white">
                        <h5 className="modal-title">Programar Nuevo Partido</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={handleClose}></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="mb-3">
                                <label className="form-label">Rival</label>
                                <input type="text" name="rival" className="form-control" placeholder="Ej: Dep. Lorica" onChange={handleChange} required />
                            </div>
                            
                            <div className="row">
                                <div className="col-6 mb-3">
                                    <label className="form-label">Fecha</label>
                                    <input type="date" name="fecha" className="form-control" onChange={handleChange} required />
                                </div>
                                <div className="col-6 mb-3">
                                    <label className="form-label">Hora</label>
                                    <input type="time" name="hora" className="form-control" onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Lugar</label>
                                <input type="text" name="lugar" className="form-control" placeholder="Ej: Cancha Municipal" onChange={handleChange} required />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Categoría</label>
                                <select name="idCategoria" className="form-select" onChange={handleChange}>
                                    {categorias.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={handleClose}>Cancelar</button>
                            <button type="submit" className="btn btn-success">Agendar Partido</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PartidoModal;