package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.Persona;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PersonaRepository extends JpaRepository<Persona, String> {
    // Buscar por cédula (que será el username)
    Optional<Persona> findByNumIdent(String numIdent);
}