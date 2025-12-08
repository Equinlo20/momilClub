package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "categorias")
public class Categoria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idCategoria;

    @Column(nullable = false, unique = true)
    private String nombre; // Ej: "Sub 10"

    @Column(nullable = false)
    private Integer edadMinima;

    @Column(nullable = false)
    private Integer edadMaxima;
    
    // Descripción opcional
    private String descripcion;
}