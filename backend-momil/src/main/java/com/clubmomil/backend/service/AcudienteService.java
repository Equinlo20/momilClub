package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.AcudienteRegistroDTO;
import com.clubmomil.backend.entity.Acudiente;
import com.clubmomil.backend.entity.Jugador;
import com.clubmomil.backend.entity.Persona;
import com.clubmomil.backend.repository.AcudienteRepository;
import com.clubmomil.backend.repository.JugadorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class AcudienteService {

    private final AcudienteRepository acudienteRepository;
    private final JugadorRepository jugadorRepository;
    private final PasswordEncoder passwordEncoder;

    public Acudiente registrarAcudiente(AcudienteRegistroDTO dto) {
        if (acudienteRepository.existsById(dto.getNumIdent())) {
            throw new RuntimeException("El acudiente con cédula " + dto.getNumIdent() + " ya existe.");
        }

        Acudiente nuevoAcudiente = new Acudiente();

        // 1. Datos Personales
        nuevoAcudiente.setNumIdent(dto.getNumIdent());
        nuevoAcudiente.setNombre(dto.getNombre());
        nuevoAcudiente.setApellido(dto.getApellido());
        nuevoAcudiente.setFechaNacimiento(dto.getFechaNacimiento());
        nuevoAcudiente.setTelefono(dto.getTelefono());
        nuevoAcudiente.setDireccion(dto.getDireccion());
        nuevoAcudiente.setRol(Persona.Rol.ACUDIENTE);
        nuevoAcudiente.setParentesco(dto.getParentesco());

        // 2. Generar usuario y contraseña (Cédula = Clave)
        nuevoAcudiente.setPassword(passwordEncoder.encode(dto.getNumIdent()));

        // 3. VINCULACIÓN CON JUGADORES (RF-04)
        Set<Jugador> jugadoresEncontrados = new HashSet<>();
        
        if (dto.getIdJugadoresACargo() != null && !dto.getIdJugadoresACargo().isEmpty()) {
            List<Jugador> jugadoresDB = jugadorRepository.findAllById(dto.getIdJugadoresACargo());
            if (jugadoresDB.size() != dto.getIdJugadoresACargo().size()) {
                throw new RuntimeException("Uno o más jugadores indicados no existen en la base de datos.");
            }
            jugadoresEncontrados.addAll(jugadoresDB);
        }
        
        nuevoAcudiente.setJugadoresACargo(jugadoresEncontrados);

        return acudienteRepository.save(nuevoAcudiente);
    }
    
    public List<Acudiente> listarTodos() {
        return acudienteRepository.findAll();
    }

    public Acudiente actualizarAcudiente(String id, AcudienteRegistroDTO dto) {
        Acudiente actual = acudienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Acudiente no encontrado"));

        actual.setNombre(dto.getNombre());
        actual.setApellido(dto.getApellido());
        actual.setTelefono(dto.getTelefono());
        actual.setDireccion(dto.getDireccion());
        actual.setParentesco(dto.getParentesco()); // Campo específico
        
        // Nota: Por simplicidad, en este editar no cambiamos los hijos vinculados, solo datos personales.
        
        return acudienteRepository.save(actual);
    }

    public void eliminarAcudiente(String id) {
        acudienteRepository.deleteById(id);
    }

}