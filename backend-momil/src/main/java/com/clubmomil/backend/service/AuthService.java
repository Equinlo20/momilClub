package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.InscripcionDTO;
import com.clubmomil.backend.entity.Acudiente;
import com.clubmomil.backend.entity.Categoria;
import com.clubmomil.backend.entity.Jugador;
import com.clubmomil.backend.entity.Persona;
import com.clubmomil.backend.repository.AcudienteRepository;
import com.clubmomil.backend.repository.CategoriaRepository;
import com.clubmomil.backend.repository.JugadorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate; // <--- Importante
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AcudienteRepository acudienteRepository;
    private final JugadorRepository jugadorRepository;
    private final CategoriaRepository categoriaRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public String inscribirse(InscripcionDTO dto) {

        // 1. Validaciones
        if (acudienteRepository.existsById(dto.getNumIdentAcudiente())) {
            throw new RuntimeException("Error: El acudiente ya está registrado.");
        }
        if (jugadorRepository.existsById(dto.getNumIdentJugador())) {
            throw new RuntimeException("Error: El jugador ya existe.");
        }

        // 2. Crear JUGADOR
        Jugador jugador = new Jugador();
        jugador.setNumIdent(dto.getNumIdentJugador());
        jugador.setNombre(dto.getNombreJugador());
        jugador.setApellido(dto.getApellidoJugador());
        jugador.setFechaNacimiento(dto.getFechaNacimiento()); // El hijo SÍ tiene fecha real
        jugador.setGenero(dto.getGenero());
        
        // Asignar categoría obligatoria (Buscamos la primera disponible)
        List<Categoria> categorias = categoriaRepository.findAll();
        if (categorias.isEmpty()) {
            throw new RuntimeException("Error: No hay categorías creadas. Contacte al admin.");
        }
        jugador.setCategoria(categorias.get(0));

        // Contraseña por defecto para el niño
        jugador.setPassword(passwordEncoder.encode(dto.getNumIdentJugador()));
        jugador.setRol(Persona.Rol.JUGADOR); 
        
        jugador = jugadorRepository.save(jugador);

        // 3. Crear ACUDIENTE
        Acudiente acudiente = new Acudiente();
        acudiente.setNumIdent(dto.getNumIdentAcudiente());
        acudiente.setNombre(dto.getNombreAcudiente());
        acudiente.setApellido(dto.getApellidoAcudiente());
        acudiente.setTelefono(dto.getTelefono());
        acudiente.setDireccion(dto.getDireccion());
        acudiente.setParentesco(dto.getParentesco());
        
        // --- CORRECCIÓN AQUÍ: Fecha genérica para el papá ---
        acudiente.setFechaNacimiento(LocalDate.of(1980, 1, 1)); 
        // ----------------------------------------------------

        acudiente.setPassword(passwordEncoder.encode(dto.getPassword()));
        acudiente.setRol(Persona.Rol.ACUDIENTE);

        // 4. Vincular Padre e Hijo
        Set<Jugador> hijos = new HashSet<>();
        hijos.add(jugador);
        acudiente.setJugadoresACargo(hijos);

        acudienteRepository.save(acudiente);

        return "¡Registro exitoso! Ahora puedes iniciar sesión.";
    }
}