import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
    const navigate = useNavigate();
    const nombreUsuario = localStorage.getItem('nombre') || 'Usuario';

    const handleLogout = () => {
        // Borrar todo rastro de sesión
        localStorage.clear();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-light bg-light shadow-sm px-4">
            <span className="navbar-brand mb-0 h1 text-primary">Panel de Control</span>
            <div className="d-flex align-items-center">
                <span className="me-3 fw-bold text-dark">Hola, {nombreUsuario}</span>
                <button onClick={handleLogout} className="btn btn-outline-danger btn-sm d-flex align-items-center">
                    <FaSignOutAlt className="me-2" /> Salir
                </button>
            </div>
        </nav>
    );
};

export default Navbar;