package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.EstadisticaRegistroDTO;
import com.clubmomil.backend.service.EstadisticaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/estadisticas")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class EstadisticaController {

    private final EstadisticaService estadisticaService;

    // 1. Obtener Ranking de Goleadores
    @GetMapping("/ranking")
    public ResponseEntity<?> obtenerRanking() {
        return ResponseEntity.ok(estadisticaService.obtenerRanking());
    }

    // 2. Registrar o Actualizar estadísticas (Lógica Inteligente)
    @PostMapping("/registrar")
    public ResponseEntity<?> registrar(@RequestBody EstadisticaRegistroDTO dto) {
        try {
            // Usamos el método nuevo guardarOActualizar
            return ResponseEntity.ok(estadisticaService.guardarOActualizar(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // 3. Ver qué jugadores ya tienen datos en este partido
    @GetMapping("/partido/{idPartido}")
    public ResponseEntity<?> listarPorPartido(@PathVariable Long idPartido) {
        return ResponseEntity.ok(estadisticaService.listarPorPartido(idPartido));
    }

    // ...
    @GetMapping("/jugador/{numIdent}")
    public ResponseEntity<?> listarHistorialJugador(@PathVariable String numIdent) {
        return ResponseEntity.ok(estadisticaService.listarHistorialJugador(numIdent));
    }
}