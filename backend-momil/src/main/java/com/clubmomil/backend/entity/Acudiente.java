package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.util.Set;
import java.util.HashSet;

@Entity
@Data
@EqualsAndHashCode(callSuper = true)
@PrimaryKeyJoinColumn(name = "persona_numIdent")
@Table(name = "acudientes")
public class Acudiente extends Persona {

    private String parentesco; // Padre, Madre, Tío, etc.

    // Relación: Un acudiente puede tener muchos jugadores a cargo
    // Usamos @ManyToMany porque es más flexible (según tu diagrama ERD)
    @ManyToMany
    @JoinTable(
        name = "acudiente_jugador",
        joinColumns = @JoinColumn(name = "acudiente_id"),
        inverseJoinColumns = @JoinColumn(name = "jugador_id")
    )
    private Set<Jugador> jugadoresACargo = new HashSet<>();
}