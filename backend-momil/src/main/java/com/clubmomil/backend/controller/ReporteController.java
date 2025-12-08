package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.DashboardResumenDTO;
import com.clubmomil.backend.dto.GraficoDTO; // <--- NUEVO
import com.clubmomil.backend.entity.Categoria; // <--- NUEVO
import com.clubmomil.backend.entity.Partido; // <--- NUEVO
import com.clubmomil.backend.repository.CategoriaRepository; // <--- NUEVO
import com.clubmomil.backend.repository.JugadorRepository;
import com.clubmomil.backend.repository.MensualidadRepository;
import com.clubmomil.backend.repository.PartidoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/reportes")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class ReporteController {

    private final JugadorRepository jugadorRepository;
    private final MensualidadRepository mensualidadRepository;
    private final PartidoRepository partidoRepository;
    private final CategoriaRepository categoriaRepository; // <--- INYECCIÓN NUEVA

    // 1. TU KPI ORIGINAL (Mantenemos tu lógica de negocio)
    @GetMapping("/resumen")
    public ResponseEntity<DashboardResumenDTO> obtenerResumen() {
        long totalJugadores = jugadorRepository.count();
        long totalDeudores = mensualidadRepository.findByEstado("PENDIENTE").size();
        
        long pagosTotal = mensualidadRepository.count();
        long pagosAlDia = mensualidadRepository.findByEstado("PAGADO").size();
        long porcentaje = pagosTotal > 0 ? (pagosAlDia * 100 / pagosTotal) : 0;
        
        long partidosTotal = partidoRepository.count();

        return ResponseEntity.ok(new DashboardResumenDTO(
            totalJugadores,
            porcentaje,
            partidosTotal,
            totalDeudores
        ));
    }

    // 2. NUEVO: Gráfico de Dona (Jugadores por Categoría)
    @GetMapping("/categorias")
    public ResponseEntity<List<GraficoDTO>> getJugadoresPorCategoria() {
        List<Categoria> categorias = categoriaRepository.findAll();
        List<GraficoDTO> data = new ArrayList<>();
        
        for (Categoria cat : categorias) {
            // Filtramos en memoria para no modificar el repositorio ahora
            long count = jugadorRepository.findAll().stream()
                    .filter(j -> j.getCategoria() != null && j.getCategoria().getIdCategoria().equals(cat.getIdCategoria()))
                    .count();
            
            if (count > 0) data.add(new GraficoDTO(cat.getNombre(), count));
        }
        return ResponseEntity.ok(data);
    }

    // 3. NUEVO: Gráfico de Barras (Tendencia de Goles)
    @GetMapping("/goles-tendencia")
    public ResponseEntity<List<GraficoDTO>> getTendenciaGoles() {
        List<Partido> partidos = partidoRepository.findAll();
        
        // Ordenamos por ID descendente (asumiendo que ID mayor es más reciente)
        partidos.sort((p1, p2) -> p2.getIdPartido().compareTo(p1.getIdPartido()));
        
        List<GraficoDTO> data = new ArrayList<>();
        int limite = Math.min(partidos.size(), 5);
        
        for (int i = 0; i < limite; i++) {
            Partido p = partidos.get(i);
            data.add(new GraficoDTO("vs " + p.getRival(), (long) p.getGolesFavor()));
        }
        
        Collections.reverse(data); // Para que el gráfico se lea cronológicamente
        return ResponseEntity.ok(data);
    }
}