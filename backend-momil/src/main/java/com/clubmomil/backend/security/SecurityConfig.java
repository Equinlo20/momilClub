package com.clubmomil.backend.security;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // Desactivar CSRF (no se usa con JWT)
            .cors(cors -> cors.configure(http)) // Permitir conexión desde React
            .authorizeHttpRequests(auth -> auth
                // RUTAS PÚBLICAS (Login y Registro inicial)
                .requestMatchers("/api/auth/**").permitAll() 
                
                // RUTAS PROTEGIDAS POR ROL (Ejemplos según tus requisitos)
                .requestMatchers("/api/entrenadores/**").hasRole("ENTRENADOR")
                .requestMatchers("/api/finanzas/**").hasAnyRole("ENTRENADOR", "ACUDIENTE") // Acudiente solo ve, Entrenador edita (se refina en controlador)
                .requestMatchers("/api/partidos/**").hasAnyRole("ENTRENADOR", "ASISTENTE", "ACUDIENTE")
                
                // CUALQUIER OTRA RUTA REQUIERE ESTAR AUTENTICADO
                .anyRequest().authenticated()
            )
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // No guardar sesión en servidor
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class); // Agregar nuestro filtro

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}