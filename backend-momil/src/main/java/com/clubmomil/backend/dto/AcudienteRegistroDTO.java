package com.clubmomil.backend.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class AcudienteRegistroDTO {
    // Datos Personales
    private String numIdent;
    private String nombre;
    private String apellido;
    private LocalDate fechaNacimiento;
    private String telefono;
    private String direccion;
    
    // Datos Específicos
    private String parentesco; // Padre, Madre, Abuelo
    
    // Lo más importante: IDs de los hijos que va a matricular
    private List<String> idJugadoresACargo; 
}