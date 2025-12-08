package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class PagoDTO {
    private LocalDate fechaPago; // Cuándo pagó el padre
}