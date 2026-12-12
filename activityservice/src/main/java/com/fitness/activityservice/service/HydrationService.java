package com.fitness.activityservice.service;

import com.fitness.activityservice.dto.HydrationSummaryResponse;
import com.fitness.activityservice.dto.WaterIntakeRequest;
import com.fitness.activityservice.model.WaterIntake;
import com.fitness.activityservice.repository.WaterIntakeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class HydrationService {
    private static final int DAILY_GOAL_ML = 2000;
    private final WaterIntakeRepository repository;

    public HydrationSummaryResponse addIntake(String userId, WaterIntakeRequest request) {
        LocalDateTime at = request.consumedAt() != null ? request.consumedAt() : LocalDateTime.now();

        repository.save(WaterIntake.builder()
                .userId(userId)
                .amountMl(request.amountMl())
                .consumedAt(at)
                .build());

        return getSummary(userId, at.toLocalDate());

    }

    public HydrationSummaryResponse getSummary(String userId, LocalDate date) {
        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay();

        int total = repository
                .findInRange(userId, start, end)
                .stream()
                .mapToInt(WaterIntake::getAmountMl)
                .sum();

        return new HydrationSummaryResponse(date, total, DAILY_GOAL_ML);
    }
}
