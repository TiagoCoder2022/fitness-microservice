package com.fitness.activityservice.controller;

import com.fitness.activityservice.dto.ActivityRequest;
import com.fitness.activityservice.dto.ActivityResponse;
import com.fitness.activityservice.dto.CalorieEstimateResponse;
import com.fitness.activityservice.model.ActivityIntensity;
import com.fitness.activityservice.model.ActivityType;
import com.fitness.activityservice.service.ActivityService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Validated
@RestController
@RequestMapping("/api/activities")
@RequiredArgsConstructor
public class ActivityController {

    private final ActivityService activityService;

    @PostMapping
    public ResponseEntity<ActivityResponse> trackActivity(
            @RequestHeader("X-User-ID") String userId,
            @Valid @RequestBody ActivityRequest request) {

        return ResponseEntity.ok(
                activityService.trackActivity(userId, request)
        );
    }

    @GetMapping
    public ResponseEntity<List<ActivityResponse>> getUserActivities(
            @RequestHeader("X-User-ID") String userId) {

        return ResponseEntity.ok(
                activityService.getUserActivities(userId)
        );
    }

    @GetMapping("/{activityId}")
    public ResponseEntity<ActivityResponse> getUserActivity(
            @RequestHeader("X-User-ID") String userId,
            @PathVariable String activityId) {

        return ResponseEntity.ok(
                activityService.getActivityById(userId, activityId)
        );
    }

    @GetMapping("/estimate")
    public ResponseEntity<CalorieEstimateResponse> estimate(
            @RequestHeader("X-User-ID") String userId,
            @RequestParam ActivityType type,
            @RequestParam @Min(1) @Max(1440) int duration,
            @RequestParam ActivityIntensity intensity) {

        return ResponseEntity.ok(
                activityService.estimateCalories(userId, type, duration, intensity)
        );
    }
}

