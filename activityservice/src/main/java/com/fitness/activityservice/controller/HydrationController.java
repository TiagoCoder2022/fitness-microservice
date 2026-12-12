package com.fitness.activityservice.controller;

import com.fitness.activityservice.dto.HydrationSummaryResponse;
import com.fitness.activityservice.dto.WaterIntakeRequest;
import com.fitness.activityservice.service.HydrationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@RestController
@RequestMapping("/api/hydration")
@RequiredArgsConstructor
public class HydrationController {
    private final HydrationService hydrationService;

    @PostMapping
    public ResponseEntity<HydrationSummaryResponse> addIntake(
            @RequestHeader("X-User-ID") String userId,
            @Valid @RequestBody WaterIntakeRequest request) {
        return ResponseEntity.ok(hydrationService.addIntake(userId, request));
    }

    @GetMapping
    public ResponseEntity<HydrationSummaryResponse> getSummary(
            @RequestHeader("X-User-ID") String userId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate
                    date) {
        return ResponseEntity.ok(hydrationService.getSummary(userId, date != null ? date : LocalDate.now()));
    }
}
