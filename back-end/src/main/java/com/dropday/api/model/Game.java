package com.dropday.api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "Game")
public class Game {

    @Id
    private Integer id;

    private String slug;
    private String name;
    private LocalDate released;

    @Column(name = "backgroundImage")
    private String backgroundImage;

    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(columnDefinition = "text[]")
    private List<String> platforms;

    private Integer metacritic;

    protected Game() {
    }

    public Integer getId() {
        return id;
    }

    public String getSlug() {
        return slug;
    }

    public String getName() {
        return name;
    }

    public LocalDate getReleased() {
        return released;
    }

    public String getBackgroundImage() {
        return backgroundImage;
    }

    public List<String> getPlatforms() {
        return platforms;
    }

    public Integer getMetacritic() {
        return metacritic;
    }
}