package com.clubmomil.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class GraficoDTO {
    private String etiqueta;
    private Long valor;
}