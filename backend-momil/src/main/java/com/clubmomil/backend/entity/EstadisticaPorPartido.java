package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "estadisticas_partido", 
       uniqueConstraints = {
           // Asegura que un jugador solo tenga UNA estadística por partido
           @UniqueConstraint(columnNames = {"jugador_id", "partido_id"}) 
       })
public class EstadisticaPorPartido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idEstadistica;

    // Métricas
    private Integer minutosJugados = 0;
    private Integer goles = 0;
    private Integer asistencias = 0;
    private Integer cardRoja = 0; // 0 o 1
    private Integer cardYellow = 0; // 0 o 1

    // RELACIONES
    
    // El jugador al que pertenece la estadística
    @ManyToOne
    @JoinColumn(name = "jugador_id", nullable = false)
    private Jugador jugador;

    // El partido al que pertenece la estadística
    @ManyToOne
    @JoinColumn(name = "partido_id", nullable = false)
    private Partido partido;
}