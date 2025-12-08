import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// --- IMPORTS DE PÁGINAS ---
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Registro from './pages/Registro'; // <--- ¡AQUÍ ESTÁ EL QUE FALTABA!

// --- IMPORTS DEL DASHBOARD ---
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import JugadoresList from './pages/JugadoresList';
import TorneosList from './pages/TorneosList';
import PartidosTorneo from './pages/PartidosTorneo';
import Finanzas from './pages/Finanzas';
import PersonalList from './pages/PersonalList';
import Estadisticas from './pages/Estadisticas';

// --- SEGURIDAD ---
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* RUTAS PÚBLICAS */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} /> {/* <--- RUTA DE REGISTRO */}

        {/* RUTAS PRIVADAS (DASHBOARD) */}
        <Route path="/dashboard" element={<DashboardLayout />}>
            
            {/* Inicio del Dashboard */}
            <Route index element={<DashboardHome />} />

            {/* Módulo Jugadores (Solo Entrenador) */}
            <Route path="jugadores" element={
                <ProtectedRoute allowedRoles={['ENTRENADOR']}>
                    <JugadoresList />
                </ProtectedRoute>
            } />

            {/* Módulo Torneos (Todos ven, pero con permisos distintos) */}
            <Route path="torneos" element={
                <ProtectedRoute allowedRoles={['ENTRENADOR', 'ASISTENTE', 'ACUDIENTE']}>
                    <TorneosList />
                </ProtectedRoute>
            } />
            <Route path="torneos/:idTorneo/partidos" element={
                <ProtectedRoute allowedRoles={['ENTRENADOR', 'ASISTENTE', 'ACUDIENTE']}>
                    <PartidosTorneo />
                </ProtectedRoute>
            } />

            {/* Módulo Staff (Solo Entrenador) */}
            <Route path="personal" element={
                <ProtectedRoute allowedRoles={['ENTRENADOR']}>
                    <PersonalList />
                </ProtectedRoute>
            } />

            {/* Módulo Finanzas (Entrenador gestiona, Acudiente paga) */}
            <Route path="finanzas" element={
                <ProtectedRoute allowedRoles={['ENTRENADOR', 'ACUDIENTE']}>
                    <Finanzas />
                </ProtectedRoute>
            } />

            {/* Módulo Estadísticas (Todos ven, Acudiente filtrado) */}
            <Route path="estadisticas" element={
                <ProtectedRoute allowedRoles={['ENTRENADOR', 'ASISTENTE', 'ACUDIENTE']}>
                    <Estadisticas />
                </ProtectedRoute>
            } />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;