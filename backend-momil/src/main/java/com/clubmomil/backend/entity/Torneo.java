package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore; // Evita bucles infinitos al convertir a JSON
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "torneos")
public class Torneo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idTorneo;

    @Column(nullable = false)
    private String nombreTorneo; // Ej: "Copa Navidad"

    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private String estado; // "En Curso", "Finalizado"

    // Relación: Muchos Torneos pertenecen a Una Temporada
    @ManyToOne
    @JoinColumn(name = "temporada_id", nullable = false)
    @JsonIgnore // Importante: Al pedir un Torneo, no traiga toda la Temporada de nuevo (evita error cíclico)
    private Temporada temporada;
}