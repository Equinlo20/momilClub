import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const DashboardLayout = () => {
    return (
        <div className="d-flex">
            {/* Columna Izquierda: Menú Fijo */}
            <Sidebar />

            {/* Columna Derecha: Navbar + Contenido Variable */}
            <div className="d-flex flex-column w-100 bg-light" style={{ height: '100vh', overflowY: 'auto' }}>
                <Navbar />
                
                {/* Aquí se renderizarán las páginas hijas (Jugadores, Partidos, etc.) */}
                <div className="container-fluid p-4">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;