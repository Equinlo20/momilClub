package com.clubmomil.backend.repository;

import com.clubmomil.backend.entity.Torneo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TorneoRepository extends JpaRepository<Torneo, Long> {
}