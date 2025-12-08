import { useState, useEffect } from 'react';
import finanzaService from '../services/finanzaService';
import jugadorService from '../services/jugadorService'; // <--- 1. IMPORTANTE: Importar esto
import { jwtDecode } from "jwt-decode"; 
import Swal from 'sweetalert2';
import { FaMoneyBillWave, FaUser } from 'react-icons/fa';

const Finanzas = () => {
    // --- ESTADO Y DATOS DE USUARIO ---
    const [mensualidades, setMensualidades] = useState([]);
    
    const token = localStorage.getItem('token');
    const rol = localStorage.getItem('rol');
    let usuarioId = '';

    if (token) {
        const decoded = jwtDecode(token);
        usuarioId = decoded.sub;
    }

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            let data;
            if (rol === 'ACUDIENTE') {
                data = await finanzaService.listarMensualidades(usuarioId);
            } else {
                data = await finanzaService.listarMensualidades();
            }
            setMensualidades(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handlePagar = async (m) => {
        const esPadre = rol === 'ACUDIENTE';
        
        const result = await Swal.fire({
            title: esPadre ? '¿Pagar en Línea?' : '¿Registrar Pago?',
            text: esPadre 
                ? `Vas a pagar $${m.monto} de la mensualidad de ${m.jugador.nombre}.` 
                : "Se marcará esta mensualidad como pagada en efectivo.",
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: esPadre ? '💳 Pagar ahora' : '✅ Confirmar',
            confirmButtonColor: '#28a745'
        });

        if (result.isConfirmed) {
            try {
                await finanzaService.pagar(m.idMensualidad, new Date().toISOString().split('T')[0]);
                Swal.fire('¡Pago Exitoso!', 'La transacción ha sido registrada.', 'success');
                cargarDatos(); 
            } catch (error) {
                Swal.fire('Error', 'No se pudo procesar el pago', 'error');
            }
        }
    };

    // --- 2. FUNCIÓN DE COBRO MEJORADA (CON LISTA) ---
    const handleGenerarCobro = async () => {
        // A. Primero cargamos la lista de jugadores desde la BD
        let jugadores = [];
        try {
            jugadores = await jugadorService.listarTodos();
        } catch (error) {
            Swal.fire('Error', 'No se pudo cargar la lista de jugadores', 'error');
            return;
        }

        // B. Creamos las opciones HTML para el Select
        // Ordenamos alfabéticamente para facilitar la búsqueda
        const opcionesHTML = jugadores
            .sort((a, b) => a.nombre.localeCompare(b.nombre))
            .map(j => `<option value="${j.numIdent}">${j.nombre} ${j.apellido} (${j.categoria ? j.categoria.nombre : 'Sin Cat.'})</option>`)
            .join('');

        // C. Mostramos la alerta con el Select
        const { value: formValues } = await Swal.fire({
            title: 'Generar Mensualidad',
            html:
                '<label class="form-label fw-bold mt-2">Seleccionar Jugador</label>' +
                `<select id="cedula" class="swal2-select" style="display: flex; width: 80%; margin: 0 auto;">` +
                    '<option value="">-- Buscar en la lista --</option>' +
                    opcionesHTML +
                '</select>' +
                
                '<div class="row mt-3">' +
                    '<div class="col-6">' +
                        '<label class="form-label">Mes</label>' +
                        '<input id="mes" type="number" placeholder="Ej: 3" class="swal2-input" min="1" max="12" style="margin: 0 auto; width: 100%;">' +
                    '</div>' +
                    '<div class="col-6">' +
                        '<label class="form-label">Monto</label>' +
                        '<input id="monto" type="number" placeholder="$" class="swal2-input" style="margin: 0 auto; width: 100%;">' +
                    '</div>' +
                '</div>',
            focusConfirm: false,
            preConfirm: () => {
                const cedula = document.getElementById('cedula').value;
                const mes = document.getElementById('mes').value;
                const monto = document.getElementById('monto').value;

                if (!cedula || !mes || !monto) {
                    Swal.showValidationMessage('⚠️ Por favor selecciona un jugador y completa los datos');
                    return false;
                }

                return {
                    numIdentJugador: cedula,
                    mes: mes,
                    anio: 2025,
                    monto: monto,
                    fechaVencimiento: `2025-${mes.padStart(2,'0')}-10`
                };
            }
        });

        if (formValues) {
            try {
                await finanzaService.generarCobro(formValues);
                Swal.fire('Creado', 'Cobro generado correctamente', 'success');
                cargarDatos();
            } catch (error) {
                Swal.fire('Error', 'No se pudo generar el cobro', 'error');
            }
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Estado de Cuenta {rol === 'ACUDIENTE' ? 'Familiar' : 'Global'}</h2>
                {rol === 'ENTRENADOR' && (
                    <button className="btn btn-success" onClick={handleGenerarCobro}>
                        <FaMoneyBillWave className="me-2" /> Nuevo Cobro
                    </button>
                )}
            </div>

            <div className="card shadow border-0">
                <div className="card-body p-0">
                    <table className="table table-hover align-middle text-center mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>Jugador</th>
                                <th>Periodo</th>
                                <th>Monto</th>
                                <th>Estado</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mensualidades.map((m) => (
                                <tr key={m.idMensualidad}>
                                    <td className="text-start ps-4">
                                        <div className="fw-bold"><FaUser className="me-2 text-muted"/>{m.jugador.nombre} {m.jugador.apellido}</div>
                                        <small className="text-muted">{m.jugador.categoria ? m.jugador.categoria.nombre : 'Sin Cat.'}</small>
                                    </td>
                                    <td>{m.mes} / {m.anio}</td>
                                    <td className="fw-bold">${m.monto.toLocaleString()}</td>
                                    <td>
                                        {m.estado === 'PAGADO' ? (
                                            <span className="badge bg-success rounded-pill px-3">Pagado</span>
                                        ) : (
                                            <span className="badge bg-danger rounded-pill px-3">Pendiente</span>
                                        )}
                                    </td>
                                    <td>
                                        {m.estado !== 'PAGADO' && (
                                            <button 
                                                className={`btn btn-sm ${rol === 'ACUDIENTE' ? 'btn-primary' : 'btn-outline-success'}`}
                                                onClick={() => handlePagar(m)}
                                            >
                                                {rol === 'ACUDIENTE' ? 'Pagar Ahora' : 'Registrar Pago'}
                                            </button>
                                        )}
                                        {m.estado === 'PAGADO' && <span className="text-muted small">{m.fechaPago}</span>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {mensualidades.length === 0 && <div className="p-4 text-center text-muted">No hay registros financieros.</div>}
                </div>
            </div>
        </div>
    );
};

export default Finanzas;