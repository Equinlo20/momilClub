package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Data
@EqualsAndHashCode(callSuper = true)
@PrimaryKeyJoinColumn(name = "persona_numIdent")
@Table(name = "asistentes")
public class Asistente extends Persona {

    private String labor; // Ej: Kinesiólogo, Preparador físico
}