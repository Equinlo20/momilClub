package com.clubmomil.backend.service;

import com.clubmomil.backend.dto.JugadorRegistroDTO;
import com.clubmomil.backend.entity.Categoria;
import com.clubmomil.backend.entity.Jugador;
import com.clubmomil.backend.entity.Persona;
import com.clubmomil.backend.repository.CategoriaRepository;
import com.clubmomil.backend.repository.JugadorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Period;

@Service
@RequiredArgsConstructor // Inyecta los repositorios automáticamente
public class JugadorService {

    private final JugadorRepository jugadorRepository;
    private final CategoriaRepository categoriaRepository;
    private final PasswordEncoder passwordEncoder;

    public Jugador registrarJugador(JugadorRegistroDTO dto) {
        // 1. Validar si ya existe la cédula
        if (jugadorRepository.existsById(dto.getNumIdent())) {
            throw new RuntimeException("El jugador con cédula " + dto.getNumIdent() + " ya existe.");
        }

        // 2. Calcular edad
        int edad = Period.between(dto.getFechaNacimiento(), LocalDate.now()).getYears();

        // 3. Determinar Categoría Automáticamente (Lógica del Negocio)
        Categoria categoriaAsignada = determinarCategoria(edad);

        // 4. Crear entidad Jugador
        Jugador nuevoJugador = new Jugador();
        
        // Datos de Persona (Padre)
        nuevoJugador.setNumIdent(dto.getNumIdent());
        nuevoJugador.setNombre(dto.getNombre());
        nuevoJugador.setApellido(dto.getApellido());
        nuevoJugador.setFechaNacimiento(dto.getFechaNacimiento());
        nuevoJugador.setTelefono(dto.getTelefono());
        nuevoJugador.setDireccion(dto.getDireccion());
        nuevoJugador.setRol(Persona.Rol.JUGADOR);

        // Generar credenciales automáticas: Usuario y Clave = Cédula
        String passwordEncriptada = passwordEncoder.encode(dto.getNumIdent());
        nuevoJugador.setPassword(passwordEncriptada);

        // Datos específicos de Jugador
        nuevoJugador.setPeso(dto.getPeso());
        nuevoJugador.setAltura(dto.getAltura());
        nuevoJugador.setDorsal(dto.getDorsal());
        nuevoJugador.setPosicion(dto.getPosicion());
        nuevoJugador.setGenero(dto.getGenero());
        
        // Asignar la categoría calculada
        nuevoJugador.setCategoria(categoriaAsignada);

        // 5. Guardar en Base de Datos
        return jugadorRepository.save(nuevoJugador);
    }

    // Método privado para buscar la categoría correcta según la edad
    private Categoria determinarCategoria(int edad) {
        String nombreCategoria;
        
        if (edad <= 8) nombreCategoria = "Sub 8";
        else if (edad <= 10) nombreCategoria = "Sub 10";
        else if (edad <= 12) nombreCategoria = "Sub 12";
        else if (edad <= 14) nombreCategoria = "Sub 14";
        else if (edad <= 16) nombreCategoria = "Sub 16";
        else if (edad <= 20) nombreCategoria = "Sub 18"; // Segun tu requisito llega hasta 20 años
        else throw new RuntimeException("El jugador tiene " + edad + " años, no aplica para ninguna categoría del club.");

        return categoriaRepository.findByNombre(nombreCategoria)
                .orElseThrow(() -> new RuntimeException("Error: La categoría " + nombreCategoria + " no está creada en base de datos."));
    }


    // 1. LISTAR TODOS LOS JUGADORES
    public java.util.List<Jugador> listarTodos() {
        return jugadorRepository.findAll();
    }

    // 2. BUSCAR UN JUGADOR POR CÉDULA
    public Jugador obtenerPorId(String id) {
        return jugadorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Jugador no encontrado con cédula: " + id));
    }

    // 3. EDITAR JUGADOR
    // Nota: Solo permitimos editar datos físicos/deportivos, no la cédula (ID)
    public Jugador actualizarJugador(String id, JugadorRegistroDTO dto) {
        Jugador jugadorActual = obtenerPorId(id);

        jugadorActual.setNombre(dto.getNombre());
        jugadorActual.setApellido(dto.getApellido());
        jugadorActual.setTelefono(dto.getTelefono());
        jugadorActual.setDireccion(dto.getDireccion());
        
        jugadorActual.setPeso(dto.getPeso());
        jugadorActual.setAltura(dto.getAltura());
        jugadorActual.setDorsal(dto.getDorsal());
        jugadorActual.setPosicion(dto.getPosicion());

        // Si cambió la fecha de nacimiento, recalculamos la categoría
        if (!jugadorActual.getFechaNacimiento().equals(dto.getFechaNacimiento())) {
            int nuevaEdad = Period.between(dto.getFechaNacimiento(), LocalDate.now()).getYears();
            jugadorActual.setCategoria(determinarCategoria(nuevaEdad));
            jugadorActual.setFechaNacimiento(dto.getFechaNacimiento());
        }

        return jugadorRepository.save(jugadorActual);
    }

    // 4. ELIMINAR JUGADOR
    public void eliminarJugador(String id) {
        if (!jugadorRepository.existsById(id)) {
            throw new RuntimeException("No se puede eliminar, el jugador no existe.");
        }
        jugadorRepository.deleteById(id);
    }
}