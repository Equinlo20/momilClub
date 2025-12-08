package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class JugadorRegistroDTO {
    // Datos Personales
    private String numIdent;
    private String nombre;
    private String apellido;
    private LocalDate fechaNacimiento;
    private String telefono;
    private String direccion;
    
    // Datos Deportivos
    private Double peso;
    private Double altura;
    private Integer dorsal;
    private String posicion;
    private String genero;
    
    // Nota: No pedimos la Categoría aquí, porque el sistema la calculará automáticamente.
    // Tampoco pedimos password, el sistema generará una por defecto (ej: la misma cédula).
}