package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.Acudiente;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AcudienteRepository extends JpaRepository<Acudiente, String> {
}