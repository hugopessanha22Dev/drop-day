package com.dropday.api.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.dropday.api.model.Game;
import com.dropday.api.model.GameResponse;
import com.dropday.api.repository.GameRepository;

import java.time.LocalDate;

@Service
public class GameService {

    private final GameRepository repository;

    public GameService(GameRepository repository) {
        this.repository = repository;
    }

    public Page<GameResponse> findAll(LocalDate from, LocalDate to, Pageable pageable) {
        Page<Game> games = from != null && to != null
                ? repository.findByReleasedBetween(from, to, pageable)
                : repository.findAll(pageable);
        return games.map(GameResponse::from);
    }

    public GameResponse findById(Integer id) {
        return repository.findById(id)
                .map(GameResponse::from)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Game not found"));
    }
}