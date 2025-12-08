package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.PartidoCreacionDTO;
import com.clubmomil.backend.dto.PartidoResultadoDTO;
import com.clubmomil.backend.entity.Categoria;
import com.clubmomil.backend.entity.Partido;
import com.clubmomil.backend.entity.Torneo;
import com.clubmomil.backend.repository.CategoriaRepository;
import com.clubmomil.backend.repository.PartidoRepository;
import com.clubmomil.backend.repository.TorneoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PartidoService {

    private final PartidoRepository partidoRepository;
    private final TorneoRepository torneoRepository;
    private final CategoriaRepository categoriaRepository;

    // 1. Programar Partido (RF-08)
    public Partido programarPartido(PartidoCreacionDTO dto) {
        Torneo torneo = torneoRepository.findById(dto.getIdTorneo())
                .orElseThrow(() -> new RuntimeException("Torneo no encontrado"));
        
        Categoria categoria = categoriaRepository.findById(dto.getIdCategoria())
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        Partido partido = new Partido();
        partido.setFecha(dto.getFecha());
        partido.setHora(dto.getHora());
        partido.setRival(dto.getRival());
        partido.setLugar(dto.getLugar());
        partido.setEstado("Programado");
        
        // Inicializamos marcador en 0 (opcional, o dejarlo null)
        partido.setGolesFavor(0);
        partido.setGolesContra(0);

        partido.setTorneo(torneo);
        partido.setCategoria(categoria);

        return partidoRepository.save(partido);
    }

    // 2. Registrar Resultado (RF-09)
    public Partido registrarResultado(Long idPartido, PartidoResultadoDTO dto) {
        Partido partido = partidoRepository.findById(idPartido)
                .orElseThrow(() -> new RuntimeException("Partido no encontrado"));

        partido.setGolesFavor(dto.getGolesFavor());
        partido.setGolesContra(dto.getGolesContra());
        partido.setEstado("Finalizado");

        return partidoRepository.save(partido);
    }

    // 3. Listar partidos por Torneo
    public List<Partido> listarPorTorneo(Long idTorneo) {
        return partidoRepository.findByTorneo_IdTorneo(idTorneo);
    }
}