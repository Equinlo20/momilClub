package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;
import java.util.ArrayList; // Importante para la lista
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "temporadas")
public class Temporada {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idTemporada;

    @Column(nullable = false, unique = true)
    private String nombre; // Ej: "2025"

    private LocalDate fechaInicio;
    private LocalDate fechaFin;

    private String estado; // "Activa", "Finalizada"

    // Relación: Una Temporada tiene muchos Torneos
    // 'mappedBy' indica que la dueña de la relación es la clase Torneo
    @OneToMany(mappedBy = "temporada", cascade = CascadeType.ALL)
    private List<Torneo> torneos = new ArrayList<>();
}