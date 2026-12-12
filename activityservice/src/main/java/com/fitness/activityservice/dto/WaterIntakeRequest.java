package com.fitness.activityservice.dto;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public record WaterIntakeRequest(@NotNull @Min(50) @Max(2000) Integer amountMl, LocalDateTime consumedAt) {}

