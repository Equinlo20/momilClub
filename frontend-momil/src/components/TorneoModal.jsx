import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import competicionService from '../services/competicionService';

const TorneoModal = ({ show, handleClose, idTemporada, recargarLista }) => {
    
    const initialState = {
        nombreTorneo: '',
        fechaInicio: '',
        fechaFin: ''
    };

    const [formData, setFormData] = useState(initialState);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!idTemporada) {
            Swal.fire('Error', 'No se identificó la temporada.', 'error');
            return;
        }

        try {
            await competicionService.crearTorneo({
                ...formData,
                idTemporada: idTemporada // Vinculamos el torneo a la temporada seleccionada
            });

            Swal.fire('Creado', 'Torneo registrado correctamente.', 'success');
            setFormData(initialState);
            handleClose();
            recargarLista(); // Refrescar la pantalla de atrás
        } catch (error) {
            Swal.fire('Error', 'No se pudo crear el torneo.', 'error');
        }
    };

    if (!show) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header bg-warning text-dark">
                        <h5 className="modal-title">Nuevo Torneo</h5>
                        <button type="button" className="btn-close" onClick={handleClose}></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="mb-3">
                                <label className="form-label">Nombre del Torneo</label>
                                <input 
                                    type="text" 
                                    name="nombreTorneo" 
                                    className="form-control" 
                                    placeholder="Ej: Copa Navidad" 
                                    onChange={handleChange} 
                                    required 
                                />
                            </div>
                            <div className="row">
                                <div className="col-6 mb-3">
                                    <label className="form-label">Fecha Inicio</label>
                                    <input type="date" name="fechaInicio" className="form-control" onChange={handleChange} required />
                                </div>
                                <div className="col-6 mb-3">
                                    <label className="form-label">Fecha Fin</label>
                                    <input type="date" name="fechaFin" className="form-control" onChange={handleChange} required />
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={handleClose}>Cancelar</button>
                            <button type="submit" className="btn btn-warning">Guardar Torneo</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TorneoModal;