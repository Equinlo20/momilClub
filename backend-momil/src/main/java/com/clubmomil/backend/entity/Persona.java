package com.clubmomil.backend.entity;

import jakarta.persistence.*;
import lombok.Data; // Lombok nos ahorra los Getters y Setters
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;

@Entity
@Data // Genera getters, setters, toString, etc. automáticamente
@NoArgsConstructor
@AllArgsConstructor
@Inheritance(strategy = InheritanceType.JOINED) // Estrategia clave para tu herencia
@Table(name = "personas")
public class Persona {

    @Id
    @Column(length = 20, nullable = false, unique = true)
    private String numIdent; // Cédula (será el ID y el Usuario para login)

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 100)
    private String apellido;

    @Column(nullable = false)
    private LocalDate fechaNacimiento;

    @Column(length = 20)
    private String telefono;

    @Column(length = 255)
    private String direccion;

    // Campos para la seguridad (Login)
    @Column(nullable = false)
    private String password; // La contraseña encriptada

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Rol rol; // ENTRENADOR, ASISTENTE, ACUDIENTE, JUGADOR

    // Enumeración interna para los Roles
    public enum Rol {
        ENTRENADOR,
        ASISTENTE,
        ACUDIENTE,
        JUGADOR
    }
}