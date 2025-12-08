package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.EstadisticaPorPartido;
import com.clubmomil.backend.entity.Jugador;
import com.clubmomil.backend.entity.Partido;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.Optional;

import java.util.List;

public interface EstadisticaRepository extends JpaRepository<EstadisticaPorPartido, Long> {
    // Para ver el historial de un jugador (Portal Acudiente)
    List<EstadisticaPorPartido> findByJugador_NumIdent(String numIdent);

    // REEMPLAZA TU @QUERY ACTUAL POR ESTE:
    @Query("SELECT s.jugador, SUM(s.goles), SUM(s.asistencias), SUM(s.cardYellow), SUM(s.cardRoja), SUM(s.minutosJugados) " +
           "FROM EstadisticaPorPartido s " +
           "GROUP BY s.jugador " +
           "ORDER BY SUM(s.goles) DESC, SUM(s.asistencias) DESC")
    List<Object[]> obtenerRankingGoleadores();

    // Buscar estadística específica de un jugador en un partido
        Optional<EstadisticaPorPartido> findByJugadorAndPartido(Jugador jugador, Partido partido);
        
        // Listar todas las estadísticas de un partido (para el frontend)
        List<EstadisticaPorPartido> findByPartido_IdPartido(Long idPartido);
        
}