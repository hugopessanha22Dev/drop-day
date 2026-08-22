package com.dropday.api.service;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

import com.dropday.api.model.Game;
import com.dropday.api.repository.GameRepository;

class GameServiceTest {

    @Test
    void mapsRepositoryResultsToApiResponses() {
        GameRepository repository = Mockito.mock(GameRepository.class);
        Game game = Mockito.mock(Game.class);
        Mockito.when(game.getId()).thenReturn(42);
        Mockito.when(game.getName()).thenReturn("DropDay Test Game");
        Mockito.when(game.getReleased()).thenReturn(LocalDate.of(2026, 8, 22));
        Mockito.when(repository.findAll(PageRequest.of(0, 20)))
            .thenReturn(new PageImpl<>(List.of(game)));

        GameService service = new GameService(repository);

        assertThat(service.findAll(null, null, PageRequest.of(0, 20)).getContent())
            .singleElement()
            .satisfies(response -> {
                assertThat(response.id()).isEqualTo(42);
                assertThat(response.name()).isEqualTo("DropDay Test Game");
                assertThat(response.released()).isEqualTo(LocalDate.of(2026, 8, 22));
            });
        Mockito.verify(repository).findAll(PageRequest.of(0, 20));
    }
}