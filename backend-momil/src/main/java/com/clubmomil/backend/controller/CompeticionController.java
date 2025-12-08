package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.TemporadaDTO;
import com.clubmomil.backend.dto.TorneoDTO;
import com.clubmomil.backend.service.CompeticionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/competiciones")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CompeticionController {

    private final CompeticionService competicionService;

    // 1. Crear Temporada
    @PostMapping("/temporadas")
    public ResponseEntity<?> crearTemporada(@RequestBody TemporadaDTO dto) {
        return ResponseEntity.ok(competicionService.crearTemporada(dto));
    }

    // 2. Listar Temporadas (y ver sus torneos)
    @GetMapping("/temporadas")
    public ResponseEntity<?> listarTemporadas() {
        return ResponseEntity.ok(competicionService.listarTemporadas());
    }

    // 3. Crear Torneo (dentro de una temporada)
    @PostMapping("/torneos")
    public ResponseEntity<?> crearTorneo(@RequestBody TorneoDTO dto) {
        try {
            return ResponseEntity.ok(competicionService.crearTorneo(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}