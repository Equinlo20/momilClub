package com.clubmomil.backend.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;
import java.security.Key;
import java.util.Date;

@Component
public class JwtUtils {

    // Esta es la llave secreta para firmar los tokens. 
    // En producción debería estar en application.properties, pero para la tesis la dejamos aquí.
    private static final String SECRET_KEY = "EstaEsUnaClaveSuperSecretaParaElClubDeportivoMomil2025";
    
    // El token dura 24 horas (en milisegundos)
    private static final long EXPIRATION_TIME = 86400000; 

    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }

    // 1. GENERAR TOKEN (Cuando el usuario hace login)
    public String generateToken(String username, String role) {
        return Jwts.builder()
                .setSubject(username)
                .claim("rol", role) // Guardamos el rol dentro del token
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    // 2. VALIDAR TOKEN (En cada petición)
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(getSigningKey()).build().parseClaimsJws(token);
            return true;
        } catch (JwtException e) {
            return false; // Token falso, vencido o alterado
        }
    }

    // 3. LEER EL USUARIO DEL TOKEN
    public String getUsernameFromToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }
}