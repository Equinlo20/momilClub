package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.Partido;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PartidoRepository extends JpaRepository<Partido, Long> {
    // Para ver el calendario: buscar partidos de un torneo
    List<Partido> findByTorneo_IdTorneo(Long idTorneo);
    
    // Buscar partidos por categoría (útil para el Entrenador)
    List<Partido> findByCategoria_IdCategoria(Long idCategoria);
}