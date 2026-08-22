package com.dropday.api.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;

import com.dropday.api.model.Game;

public interface GameRepository extends JpaRepository<Game, Integer> {

    Page<Game> findByReleasedBetween(LocalDate start, LocalDate end, Pageable pageable);
}