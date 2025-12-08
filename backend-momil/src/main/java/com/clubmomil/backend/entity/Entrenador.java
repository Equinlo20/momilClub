package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDate;

@Entity
@Data
@EqualsAndHashCode(callSuper = true) // Importante para que Lombok incluya los campos de Persona
@PrimaryKeyJoinColumn(name = "persona_numIdent") // Usa la cédula como llave foránea y primaria a la vez
@Table(name = "entrenadores")
public class Entrenador extends Persona {

    @Column(nullable = false)
    private String especialidad; // Ej: Táctico, Físico

    private LocalDate fechaContrato;
}