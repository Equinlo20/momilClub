package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.MensualidadCreacionDTO;
import com.clubmomil.backend.dto.PagoDTO;
import com.clubmomil.backend.entity.Acudiente;
import com.clubmomil.backend.entity.Jugador;
import com.clubmomil.backend.entity.Mensualidad;
import com.clubmomil.backend.repository.AcudienteRepository;
import com.clubmomil.backend.repository.JugadorRepository;
import com.clubmomil.backend.repository.MensualidadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MensualidadService {

    private final MensualidadRepository mensualidadRepository;
    private final JugadorRepository jugadorRepository;
    private final AcudienteRepository acudienteRepository;

    // 1. GENERAR COBRO (Crear deuda)
    public Mensualidad generarMensualidad(MensualidadCreacionDTO dto) {
        Jugador jugador = jugadorRepository.findById(dto.getNumIdentJugador())
                .orElseThrow(() -> new RuntimeException("Jugador no encontrado"));

        // Validar si ya existe cobro para ese mes/año (Opcional pero recomendado)
        // Por simplicidad lo guardamos directo, pero podrías agregar un check aquí.

        Mensualidad mensualidad = new Mensualidad();
        mensualidad.setMes(dto.getMes());
        mensualidad.setAnio(dto.getAnio());
        mensualidad.setMonto(dto.getMonto());
        mensualidad.setFechaVencimiento(dto.getFechaVencimiento());
        mensualidad.setEstado("PENDIENTE");
        mensualidad.setJugador(jugador);

        return mensualidadRepository.save(mensualidad);
    }

    // 2. REGISTRAR PAGO
    public Mensualidad registrarPago(Long idMensualidad, PagoDTO dto) {
        Mensualidad deuda = mensualidadRepository.findById(idMensualidad)
                .orElseThrow(() -> new RuntimeException("Mensualidad no encontrada"));

        deuda.setEstado("PAGADO");
        deuda.setFechaPago(dto.getFechaPago() != null ? dto.getFechaPago() : LocalDate.now());

        return mensualidadRepository.save(deuda);
    }
    
    // 3. Consultar Deudas de un Jugador
    public List<Mensualidad> obtenerPorJugador(String idJugador) {
        return mensualidadRepository.findByJugador_NumIdent(idJugador);
    }

    // 1. Para el ADMIN: Ver todo
    public List<Mensualidad> listarTodas() {
        return mensualidadRepository.findAllByOrderByFechaVencimientoDesc();
    }

    // 2. Para el ACUDIENTE: Ver solo lo de sus hijos
    public List<Mensualidad> listarPorAcudiente(String idAcudiente) {
        // Buscamos al papá
        Acudiente padre = acudienteRepository.findById(idAcudiente)
                .orElseThrow(() -> new RuntimeException("Acudiente no encontrado"));
        
        List<Mensualidad> listaTotal = new ArrayList<>();
        
        // Recorremos sus hijos y sacamos las deudas de cada uno
        for (Jugador hijo : padre.getJugadoresACargo()) {
            listaTotal.addAll(mensualidadRepository.findByJugador_NumIdent(hijo.getNumIdent()));
        }
        return listaTotal;
    }

}