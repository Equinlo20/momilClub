package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class TemporadaDTO {
    private String nombre;
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private String estado;
}