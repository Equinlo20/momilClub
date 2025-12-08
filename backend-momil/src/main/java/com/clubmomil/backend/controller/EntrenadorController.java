package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.EntrenadorRegistroDTO;
import com.clubmomil.backend.service.EntrenadorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.clubmomil.backend.repository.EntrenadorRepository;

@RestController
@RequestMapping("/api/entrenadores")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class EntrenadorController {

    private final EntrenadorService entrenadorService;
    private final EntrenadorRepository entrenadorRepository;

    @PostMapping("/registrar")
    public ResponseEntity<?> registrar(@RequestBody EntrenadorRegistroDTO dto) {
        try {
            return ResponseEntity.ok(entrenadorService.registrarEntrenador(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> listarTodos() {
        return ResponseEntity.ok(entrenadorRepository.findAll());
    }
}