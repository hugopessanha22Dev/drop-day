package com.dropday.api.model;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class GameResponseTest {

    @Test
    void mapsAllGameFields() {
        Game game = mock(Game.class);
        var released = LocalDate.of(2026, 8, 22);
        var platforms = List.of("PC", "PlayStation 5");
        when(game.getId()).thenReturn(42);
        when(game.getSlug()).thenReturn("dropday-game");
        when(game.getName()).thenReturn("DropDay Game");
        when(game.getReleased()).thenReturn(released);
        when(game.getBackgroundImage()).thenReturn("https://example.test/game.jpg");
        when(game.getPlatforms()).thenReturn(platforms);
        when(game.getMetacritic()).thenReturn(88);

        GameResponse response = GameResponse.from(game);

        assertThat(response).isEqualTo(new GameResponse(
                42,
                "dropday-game",
                "DropDay Game",
                released,
                "https://example.test/game.jpg",
                platforms,
                88));
    }
}