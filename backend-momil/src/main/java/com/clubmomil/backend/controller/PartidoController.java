package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.PartidoCreacionDTO;
import com.clubmomil.backend.dto.PartidoResultadoDTO;
import com.clubmomil.backend.service.PartidoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/partidos")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class PartidoController {

    private final PartidoService partidoService;

    // Programar nuevo partido
    @PostMapping("/programar")
    public ResponseEntity<?> programar(@RequestBody PartidoCreacionDTO dto) {
        try {
            return ResponseEntity.ok(partidoService.programarPartido(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Registrar resultado (finalizar partido)
    @PutMapping("/{id}/resultado")
    public ResponseEntity<?> registrarResultado(@PathVariable Long id, @RequestBody PartidoResultadoDTO dto) {
        try {
            return ResponseEntity.ok(partidoService.registrarResultado(id, dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Ver calendario de un torneo
    @GetMapping("/torneo/{idTorneo}")
    public ResponseEntity<?> listarPorTorneo(@PathVariable Long idTorneo) {
        return ResponseEntity.ok(partidoService.listarPorTorneo(idTorneo));
    }
}