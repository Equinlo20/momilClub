package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class MensualidadCreacionDTO {
    private String numIdentJugador;
    private Integer mes;
    private Integer anio;
    private Double monto;
    private LocalDate fechaVencimiento;
}