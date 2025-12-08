package com.clubmomil.backend.dto;

import lombok.Data;

@Data
public class PartidoResultadoDTO {
    private Integer golesFavor;
    private Integer golesContra;
    // El estado pasará automáticamente a "Finalizado"
}