import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const userRole = localStorage.getItem('rol'); // Leemos el rol guardado en el login
    
    // Si no hay rol (no está logueado), mandar al login
    if (!userRole) {
        return <Navigate to="/login" replace />;
    }

    // Si el rol del usuario NO está en la lista de permitidos, mandar al Home
    if (!allowedRoles.includes(userRole)) {
        return <Navigate to="/dashboard" replace />;
    }

    // Si todo está bien, mostrar la página
    return children;
};

export default ProtectedRoute;