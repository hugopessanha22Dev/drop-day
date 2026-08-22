package com.dropday.api.controller;

import com.dropday.api.model.GameResponse;
import com.dropday.api.service.GameService;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class GameControllerTest {

    private final GameService service = mock(GameService.class);
    private final GameController controller = new GameController(service);
    private final PageRequest pageRequest = PageRequest.of(0, 20);

    @Test
    void delegatesFindAllWithoutDateRange() {
        var expected = new PageImpl<GameResponse>(List.of());
        when(service.findAll(null, null, pageRequest)).thenReturn(expected);

        assertThat(controller.findAll(null, null, pageRequest)).isSameAs(expected);

        verify(service).findAll(null, null, pageRequest);
    }

    @Test
    void delegatesFindAllWithDateRange() {
        var from = LocalDate.of(2026, 8, 1);
        var to = LocalDate.of(2026, 8, 31);
        var expected = new PageImpl<GameResponse>(List.of());
        when(service.findAll(from, to, pageRequest)).thenReturn(expected);

        assertThat(controller.findAll(from, to, pageRequest)).isSameAs(expected);

        verify(service).findAll(from, to, pageRequest);
    }

    @Test
    void rejectsIncompleteDateRange() {
        assertThatThrownBy(() -> controller.findAll(LocalDate.of(2026, 8, 1), null, pageRequest))
            .isInstanceOf(ResponseStatusException.class)
            .extracting(exception -> ((ResponseStatusException) exception).getStatusCode().value())
            .isEqualTo(400);
    }

    @Test
    void rejectsDateRangeWithStartAfterEnd() {
        assertThatThrownBy(() -> controller.findAll(
                LocalDate.of(2026, 8, 31),
                LocalDate.of(2026, 8, 1),
                pageRequest))
            .isInstanceOf(ResponseStatusException.class)
            .extracting(exception -> ((ResponseStatusException) exception).getStatusCode().value())
            .isEqualTo(400);
    }

    @Test
    void delegatesFindById() {
        var expected = new GameResponse(42, "dropday-game", "DropDay Game", null, null, List.of(), null);
        when(service.findById(42)).thenReturn(expected);

        assertThat(controller.findById(42)).isSameAs(expected);

        verify(service).findById(42);
    }
}