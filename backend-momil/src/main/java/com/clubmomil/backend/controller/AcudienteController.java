package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.AcudienteRegistroDTO;
import com.clubmomil.backend.service.AcudienteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/acudientes")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AcudienteController {

    private final AcudienteService acudienteService;

    @PostMapping("/registrar")
    public ResponseEntity<?> registrar(@RequestBody AcudienteRegistroDTO dto) {
        try {
            return ResponseEntity.ok(acudienteService.registrarAcudiente(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping
    public ResponseEntity<?> listar() {
        return ResponseEntity.ok(acudienteService.listarTodos());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable String id, @RequestBody AcudienteRegistroDTO dto) {
        return ResponseEntity.ok(acudienteService.actualizarAcudiente(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable String id) {
        acudienteService.eliminarAcudiente(id);
        return ResponseEntity.ok("Eliminado correctamente");
    }

}