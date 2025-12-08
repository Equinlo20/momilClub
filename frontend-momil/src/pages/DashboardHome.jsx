import { useEffect, useState } from 'react';
import api from '../services/api';
import { FaUsers, FaFutbol, FaPercentage, FaExclamationCircle, FaClipboardList } from 'react-icons/fa';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const DashboardHome = () => {
    // Estado inicial basado en tu DTO
    const [kpis, setKpis] = useState({ 
        totalJugadores: 0, 
        porcentajeCobro: 0, 
        partidosTotales: 0, 
        totalDeudores: 0 
    });
    
    const [dataDona, setDataDona] = useState(null);
    const [dataBarras, setDataBarras] = useState(null);
    const rol = localStorage.getItem('rol');

    useEffect(() => {
        if (rol !== 'ACUDIENTE') {
            cargarDatos();
        }
    }, [rol]);

    const cargarDatos = async () => {
        try {
            // 1. KPIs
            const resResumen = await api.get('/reportes/resumen');
            setKpis(resResumen.data);

            // 2. Gráficos
            const resCat = await api.get('/reportes/categorias');
            setDataDona({
                labels: resCat.data.map(d => d.etiqueta),
                datasets: [{
                    data: resCat.data.map(d => d.valor),
                    backgroundColor: ['#0d47a1', '#e31c25', '#ffca28', '#00c853', '#aa00ff'],
                }],
            });

            const resGoles = await api.get('/reportes/goles-tendencia');
            setDataBarras({
                labels: resGoles.data.map(d => d.etiqueta),
                datasets: [{
                    label: 'Goles a Favor',
                    data: resGoles.data.map(d => d.valor),
                    backgroundColor: 'rgba(13, 71, 161, 0.8)',
                }],
            });
        } catch (error) {
            console.error("Error dashboard", error);
        }
    };

    return (
        <div>
            <h2 className="mb-4 fw-bold text-primary">
                {rol === 'ACUDIENTE' ? 'Portal de Padres' : 'Panel de Control & BI'}
            </h2>

            {rol !== 'ACUDIENTE' && (
                <div className="animate__animated animate__fadeIn">
                    {/* 1. TUS KPIs ORIGINALES */}
                    <div className="row g-4 mb-5">
                        <div className="col-md-3">
                            <div className="card text-white bg-primary h-100 shadow border-0">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div><h6 className="opacity-75 text-uppercase">Jugadores</h6><h2 className="fw-bold mb-0">{kpis.totalJugadores}</h2></div>
                                        <FaUsers size={30} className="opacity-50"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card text-white bg-success h-100 shadow border-0">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div><h6 className="opacity-75 text-uppercase">Efectividad Cobro</h6><h2 className="fw-bold mb-0">{kpis.porcentajeCobro || kpis.porcentaje}%</h2></div>
                                        <FaPercentage size={30} className="opacity-50"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card text-dark bg-warning h-100 shadow border-0">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div><h6 className="opacity-75 text-uppercase">Partidos Totales</h6><h2 className="fw-bold mb-0">{kpis.partidosTotales}</h2></div>
                                        <FaFutbol size={30} className="opacity-50"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card text-white bg-danger h-100 shadow border-0">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div><h6 className="opacity-75 text-uppercase">Deudores</h6><h2 className="fw-bold mb-0">{kpis.totalDeudores}</h2></div>
                                        <FaExclamationCircle size={30} className="opacity-50"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2. GRÁFICOS NUEVOS */}
                    <div className="row g-4">
                        <div className="col-md-5">
                            <div className="card shadow border-0 h-100">
                                <div className="card-header bg-white fw-bold border-bottom-0">Distribución por Categorías</div>
                                <div className="card-body d-flex justify-content-center">
                                    <div style={{ width: '300px' }}>
                                        {dataDona ? <Doughnut data={dataDona} /> : <p className="text-muted text-center">Sin datos suficientes</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-7">
                            <div className="card shadow border-0 h-100">
                                <div className="card-header bg-white fw-bold border-bottom-0">Tendencia de Goles (Últimos 5)</div>
                                <div className="card-body">
                                    {dataBarras ? <Bar data={dataBarras} options={{ responsive: true, plugins: { legend: { display: false } } }} /> : <p className="text-muted text-center">Sin partidos registrados</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {rol === 'ACUDIENTE' && (
                <div className="alert alert-light shadow border-0 p-5 text-center">
                    <span className="bg-primary text-white rounded-circle p-4 shadow"><FaClipboardList size={40} /></span>
                    <h3 className="fw-bold text-dark mt-4">¡Hola! Nos alegra verte.</h3>
                    <p className="lead text-muted">Gestiona el progreso deportivo de tus hijos desde el menú lateral.</p>
                </div>
            )}
        </div>
    );
};

export default DashboardHome;