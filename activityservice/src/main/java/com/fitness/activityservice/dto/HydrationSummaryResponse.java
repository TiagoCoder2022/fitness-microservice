package com.fitness.activityservice.dto;

import java.time.LocalDate;

public record HydrationSummaryResponse(LocalDate date, int consumedMl, int goalMl) {}
