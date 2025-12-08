package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class TorneoDTO {
    private String nombreTorneo;
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private Long idTemporada; // Solo necesitamos el ID para saber a qué temporada pertenece
}