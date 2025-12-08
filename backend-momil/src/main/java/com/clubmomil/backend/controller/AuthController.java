package com.clubmomil.backend.controller;

import com.clubmomil.backend.dto.AuthResponseDTO;
import com.clubmomil.backend.dto.InscripcionDTO;
import com.clubmomil.backend.dto.LoginDTO;
import com.clubmomil.backend.entity.Persona;
import com.clubmomil.backend.repository.PersonaRepository;
import com.clubmomil.backend.security.JwtUtils;
import com.clubmomil.backend.service.AuthService; // <--- 1. IMPORTANTE: Importar el servicio
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final PersonaRepository personaRepository;
    private final AuthService authService; // <--- 2. IMPORTANTE: Inyectar el servicio aquí

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO loginRequest) {
        try {
            // 1. Validar usuario y contraseña (Spring Security lo hace por nosotros)
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword())
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);

            // 2. Si pasó, generar el token
            Persona persona = personaRepository.findByNumIdent(loginRequest.getUsername()).orElseThrow();
            String token = jwtUtils.generateToken(persona.getNumIdent(), persona.getRol().name());

            // 3. Devolver el token y datos básicos
            return ResponseEntity.ok(new AuthResponseDTO(token, persona.getRol().name(), persona.getNombre()));

        } catch (Exception e) {
            return ResponseEntity.status(401).body("Credenciales incorrectas");
        }
    }

    @PostMapping("/inscribirse")
    public ResponseEntity<?> inscribirse(@RequestBody InscripcionDTO dto) {
        try {
            // Ahora sí funcionará porque authService ya existe en la clase
            return ResponseEntity.ok(authService.inscribirse(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}