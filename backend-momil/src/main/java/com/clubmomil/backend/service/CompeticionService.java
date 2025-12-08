package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.TemporadaDTO;
import com.clubmomil.backend.dto.TorneoDTO;
import com.clubmomil.backend.entity.Temporada;
import com.clubmomil.backend.entity.Torneo;
import com.clubmomil.backend.repository.TemporadaRepository;
import com.clubmomil.backend.repository.TorneoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CompeticionService {

    private final TemporadaRepository temporadaRepository;
    private final TorneoRepository torneoRepository;

    // --- GESTIÓN DE TEMPORADAS ---

    public Temporada crearTemporada(TemporadaDTO dto) {
        Temporada nueva = new Temporada();
        nueva.setNombre(dto.getNombre());
        nueva.setFechaInicio(dto.getFechaInicio());
        nueva.setFechaFin(dto.getFechaFin());
        nueva.setEstado("Activa"); // Por defecto
        return temporadaRepository.save(nueva);
    }

    public List<Temporada> listarTemporadas() {
        return temporadaRepository.findAll();
    }

    // --- GESTIÓN DE TORNEOS ---

    public Torneo crearTorneo(TorneoDTO dto) {
        // 1. Buscar la temporada padre
        Temporada temporada = temporadaRepository.findById(dto.getIdTemporada())
                .orElseThrow(() -> new RuntimeException("Temporada no encontrada"));

        // 2. Crear torneo
        Torneo nuevo = new Torneo();
        nuevo.setNombreTorneo(dto.getNombreTorneo());
        nuevo.setFechaInicio(dto.getFechaInicio());
        nuevo.setFechaFin(dto.getFechaFin());
        nuevo.setEstado("En Curso");
        nuevo.setTemporada(temporada);

        return torneoRepository.save(nuevo);
    }
}