package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class AsistenteRegistroDTO {
    private String numIdent;
    private String nombre;
    private String apellido;
    private LocalDate fechaNacimiento;
    private String telefono;
    private String direccion;

    private String labor; // Ej: Kinesiólogo
}