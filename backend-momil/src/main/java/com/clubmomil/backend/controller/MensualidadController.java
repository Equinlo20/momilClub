package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.MensualidadCreacionDTO;
import com.clubmomil.backend.dto.PagoDTO;
import com.clubmomil.backend.service.MensualidadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/finanzas")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class MensualidadController {

    private final MensualidadService mensualidadService;

    // Generar deuda (Entrenador)
    @PostMapping("/generar-cobro")
    public ResponseEntity<?> generarCobro(@RequestBody MensualidadCreacionDTO dto) {
        try {
            return ResponseEntity.ok(mensualidadService.generarMensualidad(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Pagar (Entrenador marca como pagado)
    @PutMapping("/pagar/{idMensualidad}")
    public ResponseEntity<?> pagar(@PathVariable Long idMensualidad, @RequestBody PagoDTO dto) {
        try {
            return ResponseEntity.ok(mensualidadService.registrarPago(idMensualidad, dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Ver estado de cuenta de un jugador
    @GetMapping("/jugador/{idJugador}")
    public ResponseEntity<?> verEstadoCuenta(@PathVariable String idJugador) {
        return ResponseEntity.ok(mensualidadService.obtenerPorJugador(idJugador));
    }

    // Endpoint inteligente: detecta si pides todo o lo de un acudiente
    @GetMapping("/listar")
    public ResponseEntity<?> listarMensualidades(@RequestParam(required = false) String idAcudiente) {
        if (idAcudiente != null) {
            return ResponseEntity.ok(mensualidadService.listarPorAcudiente(idAcudiente));
        }
        return ResponseEntity.ok(mensualidadService.listarTodas());
    }
}