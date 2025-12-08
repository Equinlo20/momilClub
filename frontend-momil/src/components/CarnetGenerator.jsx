import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { FaIdCard, FaSpinner } from 'react-icons/fa';

const CarnetGenerator = ({ jugador }) => {
    const carnetRef = useRef();
    const [generando, setGenerando] = useState(false);

    const generarPDF = async () => {
        setGenerando(true);
        const element = carnetRef.current;
        
        try {
            // Renderiza el HTML oculto a imagen
            const canvas = await html2canvas(element, { scale: 3, useCORS: true });
            const imgData = canvas.toDataURL('image/png');
            
            // Crea PDF tamaño carnet (CR80)
            const pdf = new jsPDF('l', 'mm', [85.6, 54]);
            pdf.addImage(imgData, 'PNG', 0, 0, 85.6, 54);
            pdf.save(`Carnet_${jugador.nombre}_${jugador.apellido}.pdf`);
        } catch (error) {
            console.error("Error carnet", error);
        }
        setGenerando(false);
    };

    return (
        <>
            <button className="btn btn-sm btn-outline-dark" onClick={generarPDF} disabled={generando} title="Descargar Carnet Oficial">
                {generando ? <FaSpinner className="fa-spin"/> : <FaIdCard />}
            </button>

            {/* DISEÑO DEL CARNET (Invisible para el usuario, visible para el PDF) */}
            <div style={{ position: 'fixed', left: '-9999px', top: 0 }}>
                <div ref={carnetRef} style={{
                    width: '500px', height: '315px', 
                    background: 'linear-gradient(135deg, #1a1a2e 0%, #0d47a1 100%)',
                    color: 'white', padding: '20px', fontFamily: 'Arial, sans-serif',
                    border: '8px solid #ffca28', borderRadius: '20px', display: 'flex'
                }}>
                    {/* Área Foto */}
                    <div style={{ width: '150px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: '2px solid rgba(255,255,255,0.2)', paddingRight: '20px' }}>
                         <div style={{ width: '120px', height: '150px', background: '#e0e0e0', border: '4px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', fontWeight: 'bold' }}>
                            FOTO
                         </div>
                         <div style={{ marginTop: '15px', fontSize: '10px', textAlign: 'center' }}>VALIDO 2025</div>
                    </div>
                    
                    {/* Área Datos */}
                    <div style={{ flex: 1, paddingLeft: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <h3 style={{ margin: 0, color: '#ffca28', fontSize: '18px', letterSpacing: '2px' }}>CLUB DEPORTIVO MOMIL</h3>
                        <h1 style={{ margin: '10px 0 5px 0', fontSize: '36px', textTransform: 'uppercase', lineHeight: '1' }}>{jugador.nombre}</h1>
                        <h2 style={{ margin: '0 0 20px 0', fontSize: '28px', textTransform: 'uppercase', color: '#ddd' }}>{jugador.apellido}</h2>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '16px' }}>
                            <div><small style={{color:'#aaa'}}>CATEGORÍA</small><br/><strong>{jugador.categoria ? jugador.categoria.nombre : 'N/A'}</strong></div>
                            <div><small style={{color:'#aaa'}}>POSICIÓN</small><br/><strong>{jugador.posicion}</strong></div>
                            <div><small style={{color:'#aaa'}}>ID</small><br/><strong>{jugador.numIdent}</strong></div>
                            <div><small style={{color:'#aaa'}}>DORSAL</small><br/><strong>{jugador.dorsal || '-'}</strong></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CarnetGenerator;