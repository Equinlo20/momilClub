package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class PartidoCreacionDTO {
    private LocalDate fecha;
    private LocalTime hora;
    private String rival;
    private String lugar;
    private Long idTorneo;
    private Long idCategoria; // Importante saber quién juega
}