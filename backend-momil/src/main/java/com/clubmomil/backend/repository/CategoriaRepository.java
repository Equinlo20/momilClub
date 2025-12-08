package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    // Método mágico: Spring crea el SQL solo con ver el nombre
    Optional<Categoria> findByNombre(String nombre);
}