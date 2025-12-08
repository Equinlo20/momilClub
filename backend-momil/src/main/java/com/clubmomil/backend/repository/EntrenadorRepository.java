package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.Entrenador;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EntrenadorRepository extends JpaRepository<Entrenador, String> {
}