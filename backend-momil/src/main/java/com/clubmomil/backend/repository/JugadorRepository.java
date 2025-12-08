package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.Jugador;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JugadorRepository extends JpaRepository<Jugador, String> {
    // Ejemplo: Buscar todos los jugadores de una categoría
    List<Jugador> findByCategoria_Nombre(String nombreCategoria);
}