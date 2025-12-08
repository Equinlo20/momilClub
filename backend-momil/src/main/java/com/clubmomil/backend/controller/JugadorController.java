package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.JugadorRegistroDTO;
import com.clubmomil.backend.entity.Jugador;
import com.clubmomil.backend.service.JugadorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jugadores")
@CrossOrigin(origins = "*") // Permite que React se conecte sin bloqueos
@RequiredArgsConstructor
public class JugadorController {

    private final JugadorService jugadorService;

    @PostMapping("/registrar")
    public ResponseEntity<?> registrar(@RequestBody JugadorRegistroDTO dto) {
        try {
            Jugador jugadorGuardado = jugadorService.registrarJugador(dto);
            return ResponseEntity.ok("Jugador registrado con éxito en la categoría: " + jugadorGuardado.getCategoria().getNombre());
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

        // GET: Listar todos
    @GetMapping
    public ResponseEntity<?> listarTodos() {
        return ResponseEntity.ok(jugadorService.listarTodos());
    }

    // GET: Buscar uno solo por ID
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable String id) {
        try {
            return ResponseEntity.ok(jugadorService.obtenerPorId(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // PUT: Actualizar
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable String id, @RequestBody JugadorRegistroDTO dto) {
        try {
            Jugador actualizado = jugadorService.actualizarJugador(id, dto);
            return ResponseEntity.ok(actualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // DELETE: Eliminar
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable String id) {
        try {
            jugadorService.eliminarJugador(id);
            return ResponseEntity.ok("Jugador eliminado correctamente");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

}