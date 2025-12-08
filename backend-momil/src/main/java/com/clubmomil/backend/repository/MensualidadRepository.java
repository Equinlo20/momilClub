package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.Mensualidad;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MensualidadRepository extends JpaRepository<Mensualidad, Long> {
    // Ver pagos de un jugador específico
    List<Mensualidad> findByJugador_NumIdent(String numIdent);
    
    // Ver deudores (quiénes tienen estado PENDIENTE)
    List<Mensualidad> findByEstado(String estado);

    List<Mensualidad> findAllByOrderByFechaVencimientoDesc();
}