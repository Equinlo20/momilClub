package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.EntrenadorRegistroDTO;
import com.clubmomil.backend.entity.Entrenador;
import com.clubmomil.backend.entity.Persona;
import com.clubmomil.backend.repository.EntrenadorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EntrenadorService {

    private final EntrenadorRepository entrenadorRepository;
    private final PasswordEncoder passwordEncoder;

    public Entrenador registrarEntrenador(EntrenadorRegistroDTO dto) {
        if (entrenadorRepository.existsById(dto.getNumIdent())) {
            throw new RuntimeException("El entrenador ya existe.");
        }

        Entrenador nuevo = new Entrenador();
        
        // Datos Base
        nuevo.setNumIdent(dto.getNumIdent());
        nuevo.setNombre(dto.getNombre());
        nuevo.setApellido(dto.getApellido());
        nuevo.setFechaNacimiento(dto.getFechaNacimiento());
        nuevo.setTelefono(dto.getTelefono());
        nuevo.setDireccion(dto.getDireccion());
        nuevo.setRol(Persona.Rol.ENTRENADOR); // IMPORTANTE: Rol de Admin
        
        // Seguridad
        nuevo.setPassword(passwordEncoder.encode(dto.getNumIdent()));

        // Datos Específicos
        nuevo.setEspecialidad(dto.getEspecialidad());
        nuevo.setFechaContrato(dto.getFechaContrato());

        return entrenadorRepository.save(nuevo);
    }
}