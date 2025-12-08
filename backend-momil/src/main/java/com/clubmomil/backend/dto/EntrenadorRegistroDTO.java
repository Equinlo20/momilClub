package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class EntrenadorRegistroDTO {
    // Datos Personales
    private String numIdent;
    private String nombre;
    private String apellido;
    private LocalDate fechaNacimiento;
    private String telefono;
    private String direccion;

    // Datos Específicos
    private String especialidad; // Ej: Táctico
    private LocalDate fechaContrato;
}