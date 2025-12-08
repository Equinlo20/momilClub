package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.EstadisticaRegistroDTO;
import com.clubmomil.backend.entity.EstadisticaPorPartido;
import com.clubmomil.backend.entity.Jugador;
import com.clubmomil.backend.entity.Partido;
import com.clubmomil.backend.repository.EstadisticaRepository;
import com.clubmomil.backend.repository.JugadorRepository;
import com.clubmomil.backend.repository.PartidoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List; // <--- ¡AGREGA ESTA LÍNEA AQUÍ!

@Service
@RequiredArgsConstructor
public class EstadisticaService {

    private final EstadisticaRepository estadisticaRepository;
    private final JugadorRepository jugadorRepository;
    private final PartidoRepository partidoRepository;

    // ... (Tu método antiguo registrarEstadistica, puedes dejarlo o borrarlo si usas el nuevo)

    public EstadisticaPorPartido registrarEstadistica(EstadisticaRegistroDTO dto) {
        // ... (Tu código actual)
        Jugador jugador = jugadorRepository.findById(dto.getNumIdentJugador())
                .orElseThrow(() -> new RuntimeException("Jugador no encontrado."));
        Partido partido = partidoRepository.findById(dto.getIdPartido())
                .orElseThrow(() -> new RuntimeException("Partido no encontrado."));
        
        EstadisticaPorPartido nueva = new EstadisticaPorPartido();
        nueva.setJugador(jugador);
        nueva.setPartido(partido);
        nueva.setMinutosJugados(dto.getMinutosJugados());
        nueva.setGoles(dto.getGoles());
        nueva.setAsistencias(dto.getAsistencias());
        nueva.setCardRoja(dto.getCardRoja());
        nueva.setCardYellow(dto.getCardYellow());
        return estadisticaRepository.save(nueva);
    }

    // Ahora que importamos List arriba, puedes quitar "java.util." de aquí si quieres
    public List<Object[]> obtenerRanking() {
        return estadisticaRepository.obtenerRankingGoleadores();
    }

    // EL NUEVO MÉTODO INTELIGENTE
    public EstadisticaPorPartido guardarOActualizar(EstadisticaRegistroDTO dto) {
        Jugador jugador = jugadorRepository.findById(dto.getNumIdentJugador())
                .orElseThrow(() -> new RuntimeException("Jugador no encontrado"));
        Partido partido = partidoRepository.findById(dto.getIdPartido())
                .orElseThrow(() -> new RuntimeException("Partido no encontrado"));

        // Buscamos si ya existe
        EstadisticaPorPartido estadistica = estadisticaRepository.findByJugadorAndPartido(jugador, partido)
                .orElse(new EstadisticaPorPartido());

        // Si es nueva, asignamos las relaciones
        if (estadistica.getIdEstadistica() == null) {
            estadistica.setJugador(jugador);
            estadistica.setPartido(partido);
        }

        // Actualizamos los datos
        estadistica.setMinutosJugados(dto.getMinutosJugados());
        estadistica.setGoles(dto.getGoles());
        estadistica.setAsistencias(dto.getAsistencias());
        estadistica.setCardRoja(dto.getCardRoja());
        estadistica.setCardYellow(dto.getCardYellow());

        return estadisticaRepository.save(estadistica);
    }
    
    // ESTE ES EL MÉTODO QUE DABA ERROR (Ahora funcionará gracias al import)
    public List<EstadisticaPorPartido> listarPorPartido(Long idPartido) {
        return estadisticaRepository.findByPartido_IdPartido(idPartido);
    }

   // ...
    public List<EstadisticaPorPartido> listarHistorialJugador(String numIdent) {
        return estadisticaRepository.findByJugador_NumIdent(numIdent);
    }
}