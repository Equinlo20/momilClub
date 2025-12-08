package com.clubmomil.backend.security;

import com.clubmomil.backend.entity.Persona;
import com.clubmomil.backend.repository.PersonaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private final PersonaRepository personaRepository;

    @Override
    public UserDetails loadUserByUsername(String numIdent) throws UsernameNotFoundException {
        Persona persona = personaRepository.findByNumIdent(numIdent)
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado"));

        // Convertimos tu entidad 'Persona' en un 'User' que entiende Spring Security
        return new User(
                persona.getNumIdent(),
                persona.getPassword(),
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + persona.getRol().name()))
        );
    }
}