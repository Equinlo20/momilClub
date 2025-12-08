package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Data
@EqualsAndHashCode(callSuper = true)
@PrimaryKeyJoinColumn(name = "persona_numIdent")
@Table(name = "jugadores")
public class Jugador extends Persona {

    private Double peso;
    private Double altura;
    private Integer dorsal; // Número de camiseta
    private String posicion; // Delantero, Defensa, etc.
    private String genero;

    // Relación: Muchos jugadores pertenecen a Una categoría
    @ManyToOne
    @JoinColumn(name = "categoria_id", nullable = false)
    private Categoria categoria;
}