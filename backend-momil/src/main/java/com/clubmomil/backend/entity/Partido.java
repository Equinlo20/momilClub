package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "partidos")
public class Partido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idPartido;

    @Column(nullable = false)
    private LocalDate fecha;

    @Column(nullable = false)
    private LocalTime hora;

    @Column(nullable = false)
    private String rival; // Nombre del equipo contrario

    @Column(nullable = false)
    private String lugar; // Ej: "Estadio Municipal", "Cancha Rival"

    // Marcador (puede ser nulo al principio)
    private Integer golesFavor;
    private Integer golesContra;

    private String estado; // "Programado", "Finalizado", "Suspendido"

    // RELACIONES
    
    // Un partido pertenece a un Torneo específico
    @ManyToOne
    @JoinColumn(name = "torneo_id", nullable = false)
    private Torneo torneo;

    // Un partido es de una Categoría específica (ej: Sub 10)
    @ManyToOne
    @JoinColumn(name = "categoria_id", nullable = false)
    private Categoria categoria;
}