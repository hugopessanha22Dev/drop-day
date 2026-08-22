package com.dropday.api.model;

import java.time.LocalDate;
import java.util.List;

public record GameResponse(
        Integer id,
        String slug,
        String name,
        LocalDate released,
        String backgroundImage,
        List<String> platforms,
        Integer metacritic
) {

    public static GameResponse from(Game game) {
        return new GameResponse(
                game.getId(),
                game.getSlug(),
                game.getName(),
                game.getReleased(),
                game.getBackgroundImage(),
                game.getPlatforms(),
                game.getMetacritic()
        );
    }
}