package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "mensualidades")
public class Mensualidad {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idMensualidad;

    @Column(nullable = false)
    private Integer mes; // 1 = Enero, 12 = Diciembre

    @Column(nullable = false)
    private Integer anio; // 2025

    @Column(nullable = false)
    private Double monto; // Ej: 50000.0

    private LocalDate fechaVencimiento;
    
    @Column(nullable = false)
    private String estado; // "PENDIENTE", "PAGADO", "VENCIDO"
    
    private LocalDate fechaPago; // Fecha real en que pagó (puede ser nula)

    // Relación: Un jugador tiene muchas mensualidades
    @ManyToOne
    @JoinColumn(name = "jugador_id", nullable = false)
    private Jugador jugador;
}