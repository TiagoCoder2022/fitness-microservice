package com.fitness.activityservice.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

public record UserSettingsRequest(
        @NotNull @DecimalMin("20.0") @DecimalMax("300.0") Double weightKg) {}

