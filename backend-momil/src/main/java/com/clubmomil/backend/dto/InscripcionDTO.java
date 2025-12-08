package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class InscripcionDTO {
    // Datos del Padre (Acudiente)
    private String numIdentAcudiente;
    private String nombreAcudiente;
    private String apellidoAcudiente;
    private String telefono;
    private String direccion;
    private String parentesco;
    private String password; // Para crear su usuario

    // Datos del Hijo (Jugador)
    private String numIdentJugador;
    private String nombreJugador;
    private String apellidoJugador;
    private LocalDate fechaNacimiento;
    private String genero;
    // La categoría se calcula sola, el resto lo llena el profe después
}