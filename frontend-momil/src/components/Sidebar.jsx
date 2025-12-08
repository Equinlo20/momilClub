import { Link } from 'react-router-dom';
import { FaUsers, FaFutbol, FaMoneyBillWave, FaChartBar, FaHome, FaUserTie } from 'react-icons/fa';

const Sidebar = () => {
    const rol = localStorage.getItem('rol');

    return (
        <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style={{ width: '250px', minHeight: '100vh' }}>
            <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
                <span className="fs-4 fw-bold">⚽ Club Momil</span>
            </a>
            <hr />
            <ul className="nav nav-pills flex-column mb-auto">
                <li className="nav-item">
                    <Link to="/dashboard" className="nav-link text-white">
                        <FaHome className="me-2" /> Inicio
                    </Link>
                </li>

                {/* TODOS ven Torneos */}
                <li className="nav-item">
                    <Link to="/dashboard/torneos" className="nav-link text-white">
                        <FaFutbol className="me-2" /> Torneos y Partidos
                    </Link>
                </li>

                {/* SOLO ENTRENADOR ve Gestión de Personas */}
                {rol === 'ENTRENADOR' && (
                    <>
                        <li>
                            <Link to="/dashboard/jugadores" className="nav-link text-white">
                                <FaUsers className="me-2" /> Jugadores
                            </Link>
                        </li>
                        <li>
                            <Link to="/dashboard/personal" className="nav-link text-white">
                                <FaUserTie className="me-2" /> Staff y Padres
                            </Link>
                        </li>
                    </>
                )}

                {/* ENTRENADOR Y ACUDIENTE ven Finanzas */}
                {(rol === 'ENTRENADOR' || rol === 'ACUDIENTE') && (
                    <li className="nav-item">
                        <Link to="/dashboard/finanzas" className="nav-link text-white">
                            <FaMoneyBillWave className="me-2" /> Finanzas
                        </Link>
                    </li>
                )}
                
                {/* --- AQUÍ ESTABA EL ERROR: AGREGAMOS ACUDIENTE --- */}
                {(rol === 'ENTRENADOR' || rol === 'ASISTENTE' || rol === 'ACUDIENTE') && (
                    <li className="nav-item">
                        <Link to="/dashboard/estadisticas" className="nav-link text-white">
                            <FaChartBar className="me-2" /> Estadísticas
                        </Link>
                    </li>
                )}
            </ul>
            <hr />
            <div className="text-small text-white-50">
                <small>Rol: {rol}</small>
            </div>
        </div>
    );
};

export default Sidebar;