package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.AsistenteRegistroDTO;
import com.clubmomil.backend.service.AsistenteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.clubmomil.backend.repository.AsistenteRepository;

@RestController
@RequestMapping("/api/asistentes")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AsistenteController {

    private final AsistenteService asistenteService;
    private final AsistenteRepository asistenteRepository;

    @PostMapping("/registrar")
    public ResponseEntity<?> registrar(@RequestBody AsistenteRegistroDTO dto) {
        try {
            return ResponseEntity.ok(asistenteService.registrarAsistente(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> listarTodos() {
        return ResponseEntity.ok(asistenteRepository.findAll());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable String id, @RequestBody AsistenteRegistroDTO dto) {
        return ResponseEntity.ok(asistenteService.actualizarAsistente(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable String id) {
        asistenteService.eliminarAsistente(id);
        return ResponseEntity.ok("Eliminado correctamente");
    }
}