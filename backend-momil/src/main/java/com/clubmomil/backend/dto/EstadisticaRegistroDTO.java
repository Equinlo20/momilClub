package com.clubmomil.backend.dto;

import lombok.Data;

@Data
public class EstadisticaRegistroDTO {
    // Identificadores
    private String numIdentJugador; // Cédula del jugador
    private Long idPartido;
    
    // Métricas
    private Integer minutosJugados;
    private Integer goles;
    private Integer asistencias;
    private Integer cardRoja;
    private Integer cardYellow;
}