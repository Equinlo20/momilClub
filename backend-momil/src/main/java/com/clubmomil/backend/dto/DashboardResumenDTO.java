package com.clubmomil.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DashboardResumenDTO {
    private long totalJugadores;
    private long mensualidadesAlDia; // Porcentaje o cantidad
    private long partidosEsteMes;
    private long totalDeudores;
}