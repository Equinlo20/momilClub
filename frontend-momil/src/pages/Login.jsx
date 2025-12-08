import { useState } from 'react';
import api from '../services/api'; // Importamos nuestra conexión
import Swal from 'sweetalert2'; // Alertas bonitas
import { useNavigate } from 'react-router-dom'; // Para cambiar de página

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        
        try {
            // 1. Enviar datos al Backend (sin poner la URL completa, api.js ya la sabe)
            const response = await api.post('/auth/login', { username, password });
            
            // 2. Si es exitoso, guardar el Token y datos en el navegador
            const { token, rol, nombre } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('rol', rol);
            localStorage.setItem('nombre', nombre);

            // 3. Alerta de éxito
            Swal.fire({
                icon: 'success',
                title: `¡Bienvenido, ${nombre}!`,
                text: 'Has iniciado sesión correctamente.',
                timer: 2000,
                showConfirmButton: false
            });

            // 4. Redirigir al Dashboard (lo crearemos pronto)
            navigate('/dashboard');

        } catch (error) {
            // 5. Manejo de errores
            Swal.fire({
                icon: 'error',
                title: 'Error de Acceso',
                text: 'Cédula o contraseña incorrectas',
            });
        }
    };

    // ... lógica del handleLogin arriba ...

    return (
        <div className="d-flex justify-content-center align-items-center vh-100" 
            style={{ 
                background: 'linear-gradient(135deg, #0d47a1 0%, #00d2ff 100%)' // Fondo degradado azul
            }}>
            <div className="card shadow-lg p-5 border-0" style={{ width: '400px', borderRadius: '20px' }}>
                <div className="text-center mb-4">
                    {/* Icono animado */}
                    <div className="bg-light rounded-circle d-inline-flex p-3 mb-3 shadow-sm">
                        <span style={{ fontSize: '2rem' }}>⚽</span>
                    </div>
                    <h3 className="fw-bold text-primary">Iniciar Sesión</h3>
                    <p className="text-muted small">Acceso exclusivo para miembros</p>
                </div>
                
                <form onSubmit={handleLogin}>
                    <div className="form-floating mb-3">
                        <input 
                            type="text" 
                            className="form-control" 
                            id="floatingInput"
                            placeholder="Usuario"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required 
                        />
                        <label htmlFor="floatingInput">Usuario / Cédula</label>
                    </div>
                    <div className="form-floating mb-4">
                        <input 
                            type="password" 
                            className="form-control" 
                            id="floatingPassword"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                        <label htmlFor="floatingPassword">Contraseña</label>
                    </div>
                    
                    <button type="submit" className="btn btn-primary w-100 py-3 fw-bold shadow-sm">
                        INGRESAR
                    </button>
                </form>
                
                <div className="text-center mt-4">
                    <a href="/" className="text-decoration-none text-muted small">
                        ← Volver a la página principal
                    </a>
                </div>
            </div>
        </div>
    );
};
export default Login;