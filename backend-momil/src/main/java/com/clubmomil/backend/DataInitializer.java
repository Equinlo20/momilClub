package com.clubmomil.backend;

import com.clubmomil.backend.entity.Categoria;
import com.clubmomil.backend.entity.Entrenador;
import com.clubmomil.backend.entity.Persona;
import com.clubmomil.backend.repository.CategoriaRepository;
import com.clubmomil.backend.repository.EntrenadorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(CategoriaRepository categoriaRepository, 
                               EntrenadorRepository entrenadorRepository,
                               PasswordEncoder passwordEncoder) {
        return args -> {
            // 1. CREAR CATEGORÍAS (Tu código anterior)
            if (categoriaRepository.count() == 0) {
                crearCategoria(categoriaRepository, "Sub 8", 6, 8);
                crearCategoria(categoriaRepository, "Sub 10", 9, 10);
                crearCategoria(categoriaRepository, "Sub 12", 11, 12);
                crearCategoria(categoriaRepository, "Sub 14", 13, 14);
                crearCategoria(categoriaRepository, "Sub 16", 15, 16);
                crearCategoria(categoriaRepository, "Sub 18", 17, 20);
                System.out.println("✅ Categorías creadas.");
            }

            // 2. CREAR UN SUPER ADMIN (Para arreglar el Login)
            // Cédula: admin, Contraseña: 123
            if (!entrenadorRepository.existsById("admin")) {
                Entrenador admin = new Entrenador();
                admin.setNumIdent("admin");
                admin.setNombre("Super");
                admin.setApellido("Administrador");
                admin.setFechaNacimiento(LocalDate.of(1990, 1, 1));
                admin.setTelefono("0000000");
                admin.setDireccion("Sistema");
                admin.setRol(Persona.Rol.ENTRENADOR);
                
                // AQUÍ ESTÁ LA CLAVE: Encriptamos la contraseña con el encoder actual
                admin.setPassword(passwordEncoder.encode("123")); 
                
                admin.setEspecialidad("Ingenieria");
                admin.setFechaContrato(LocalDate.now());

                entrenadorRepository.save(admin);
                System.out.println("✅ USUARIO ADMIN CREADO: User: admin | Pass: 123");
            }
        };
    }

    private void crearCategoria(CategoriaRepository repo, String nombre, int min, int max) {
        Categoria cat = new Categoria();
        cat.setNombre(nombre);
        cat.setEdadMinima(min);
        cat.setEdadMaxima(max);
        repo.save(cat);
    }
}