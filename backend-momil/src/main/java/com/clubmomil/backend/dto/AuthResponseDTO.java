package com.clubmomil.backend.dto;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponseDTO {
    private String token;
    private String rol;
    private String nombre; // Para mostrar "Hola, Darío" en el frontend
}