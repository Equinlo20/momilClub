import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api'; // Asegúrate de que api.js permita peticiones sin token a /auth
import Swal from 'sweetalert2';
import { FaUser, FaChild, FaLock, FaArrowLeft } from 'react-icons/fa';

const Registro = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Padre, 2: Hijo
    const [formData, setFormData] = useState({
        // Padre
        numIdentAcudiente: '', nombreAcudiente: '', apellidoAcudiente: '', 
        telefono: '', direccion: '', parentesco: 'Padre', password: '',
        // Hijo
        numIdentJugador: '', nombreJugador: '', apellidoJugador: '', 
        fechaNacimiento: '', genero: 'M'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Enviamos al endpoint público que creamos
            await api.post('/auth/inscribirse', formData);
            
            Swal.fire({
                icon: 'success',
                title: '¡Bienvenido a la Familia!',
                text: 'Registro exitoso. Ahora puedes iniciar sesión.',
                confirmButtonText: 'Ir al Login'
            }).then(() => {
                navigate('/login');
            });
        } catch (error) {
            Swal.fire('Error', error.response?.data || 'No se pudo registrar', 'error');
        }
    };

    return (
        <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
            <div className="card shadow-lg border-0" style={{ maxWidth: '800px', width: '100%', borderRadius: '20px', overflow: 'hidden' }}>
                <div className="row g-0">
                    {/* Lateral Izquierdo (Imagen/Info) */}
                    <div className="col-md-5 bg-primary text-white p-5 d-flex flex-column justify-content-center align-items-center text-center">
                        <h2 className="fw-bold mb-3">Únete al Club</h2>
                        <p>Forma parte de la mejor escuela deportiva. Gestiona el progreso de tu hijo desde nuestra plataforma.</p>
                        <Link to="/" className="btn btn-outline-light mt-3 rounded-pill px-4">
                            <FaArrowLeft className="me-2"/> Volver al Inicio
                        </Link>
                    </div>

                    {/* Formulario */}
                    <div className="col-md-7 p-5">
                        <h3 className="fw-bold text-primary mb-4 text-center">Formulario de Inscripción</h3>
                        
                        <form onSubmit={handleSubmit}>
                            {/* PASO 1: DATOS DEL ACUDIENTE */}
                            {step === 1 && (
                                <div className="animate__animated animate__fadeIn">
                                    <h5 className="mb-3 text-muted"><FaUser className="me-2"/>Datos del Acudiente</h5>
                                    <div className="row g-3">
                                        <div className="col-6">
                                            <input type="text" name="numIdentAcudiente" className="form-control" placeholder="Cédula" onChange={handleChange} required />
                                        </div>
                                        <div className="col-6">
                                            <input type="text" name="telefono" className="form-control" placeholder="Celular" onChange={handleChange} required />
                                        </div>
                                        <div className="col-6">
                                            <input type="text" name="nombreAcudiente" className="form-control" placeholder="Nombre" onChange={handleChange} required />
                                        </div>
                                        <div className="col-6">
                                            <input type="text" name="apellidoAcudiente" className="form-control" placeholder="Apellido" onChange={handleChange} required />
                                        </div>
                                        <div className="col-12">
                                            <select name="parentesco" className="form-select" onChange={handleChange}>
                                                <option value="Padre">Padre</option>
                                                <option value="Madre">Madre</option>
                                                <option value="Abuelo/a">Abuelo/a</option>
                                                <option value="Otro">Otro</option>
                                            </select>
                                        </div>
                                        <div className="col-12">
                                            <div className="input-group">
                                                <span className="input-group-text bg-white border-end-0"><FaLock className="text-muted"/></span>
                                                <input type="password" name="password" className="form-control border-start-0" placeholder="Crea una contraseña" onChange={handleChange} required />
                                            </div>
                                            <small className="text-muted ms-2">Esta será tu clave para entrar al sistema.</small>
                                        </div>
                                        <div className="col-12 mt-4">
                                            <button type="button" className="btn btn-primary w-100" onClick={() => setStep(2)}>
                                                Siguiente: Datos del Jugador →
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* PASO 2: DATOS DEL JUGADOR */}
                            {step === 2 && (
                                <div className="animate__animated animate__fadeIn">
                                    <h5 className="mb-3 text-muted"><FaChild className="me-2"/>Datos del Futuro Campeón</h5>
                                    <div className="row g-3">
                                        <div className="col-6">
                                            <input type="text" name="numIdentJugador" className="form-control" placeholder="Tarjeta Identidad" onChange={handleChange} required />
                                        </div>
                                        <div className="col-6">
                                            <input type="date" name="fechaNacimiento" className="form-control" onChange={handleChange} required />
                                            <small className="text-muted">Fecha de Nacimiento</small>
                                        </div>
                                        <div className="col-6">
                                            <input type="text" name="nombreJugador" className="form-control" placeholder="Nombre Niño/a" onChange={handleChange} required />
                                        </div>
                                        <div className="col-6">
                                            <input type="text" name="apellidoJugador" className="form-control" placeholder="Apellido Niño/a" onChange={handleChange} required />
                                        </div>
                                        <div className="col-12">
                                            <select name="genero" className="form-select" onChange={handleChange}>
                                                <option value="M">Masculino</option>
                                                <option value="F">Femenino</option>
                                            </select>
                                        </div>
                                        
                                        <div className="d-flex justify-content-between mt-4">
                                            <button type="button" className="btn btn-outline-secondary" onClick={() => setStep(1)}>
                                                ← Volver
                                            </button>
                                            <button type="submit" className="btn btn-success px-4">
                                                ¡Finalizar Inscripción!
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Registro;