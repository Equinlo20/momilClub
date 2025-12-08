package com.clubmomil.backend.config;

import com.clubmomil.backend.entity.Categoria;
import com.clubmomil.backend.repository.CategoriaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final CategoriaRepository categoriaRepository;

    @Override
    public void run(String... args) throws Exception {
        if (categoriaRepository.count() == 0) {
            System.out.println("🌱 BASE DE DATOS NUEVA EN AWS: Creando categorías...");

            List<Categoria> lista = new ArrayList<>();

            // CORRECCIÓN: Agregamos edadMinima y edadMaxima
            lista.add(crear("Sub 10", "Niños de 8 a 10 años", 8, 10));
            lista.add(crear("Sub 12", "Niños de 11 a 12 años", 11, 12));
            lista.add(crear("Sub 15", "Jóvenes de 13 a 15 años", 13, 15));
            lista.add(crear("Sub 18", "Juveniles de 16 a 18 años", 16, 18));

            categoriaRepository.saveAll(lista);
            System.out.println("✅ ¡Categorías creadas con éxito en la nube!");
        }
    }

    private Categoria crear(String nombre, String descripcion, int min, int max) {
        Categoria c = new Categoria();
        c.setNombre(nombre);
        c.setDescripcion(descripcion);
        c.setEdadMinima(min); // Agregado
        c.setEdadMaxima(max); // Agregado
        return c;
    }
}