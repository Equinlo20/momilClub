package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.AsistenteRegistroDTO;
import com.clubmomil.backend.entity.Asistente;
import com.clubmomil.backend.entity.Persona;
import com.clubmomil.backend.repository.AsistenteRepository; // Asegurate de haber creado este repo antes
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AsistenteService {

    private final AsistenteRepository asistenteRepository; // Recuerda: Debes tener la interfaz en /repository
    private final PasswordEncoder passwordEncoder;

    public Asistente registrarAsistente(AsistenteRegistroDTO dto) {
        if (asistenteRepository.existsById(dto.getNumIdent())) {
            throw new RuntimeException("El asistente ya existe.");
        }

        Asistente nuevo = new Asistente();
        nuevo.setNumIdent(dto.getNumIdent());
        nuevo.setNombre(dto.getNombre());
        nuevo.setApellido(dto.getApellido());
        nuevo.setFechaNacimiento(dto.getFechaNacimiento());
        nuevo.setTelefono(dto.getTelefono());
        nuevo.setDireccion(dto.getDireccion());
        nuevo.setRol(Persona.Rol.ASISTENTE);
        
        nuevo.setPassword(passwordEncoder.encode(dto.getNumIdent()));

        nuevo.setLabor(dto.getLabor());

        return asistenteRepository.save(nuevo);
    }

    public Asistente actualizarAsistente(String id, AsistenteRegistroDTO dto) {
        Asistente actual = asistenteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Asistente no encontrado"));
        
        actual.setNombre(dto.getNombre());
        actual.setApellido(dto.getApellido());
        actual.setTelefono(dto.getTelefono());
        actual.setDireccion(dto.getDireccion());
        actual.setLabor(dto.getLabor()); // Campo específico

        return asistenteRepository.save(actual);
    }

    public void eliminarAsistente(String id) {
        asistenteRepository.deleteById(id);
    }



}