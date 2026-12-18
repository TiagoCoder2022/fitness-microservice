package com.fitness.activityservice.controller;

import com.fitness.activityservice.dto.UserSettingsRequest;
import com.fitness.activityservice.dto.UserSettingsResponse;
import com.fitness.activityservice.service.UserSettingsService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
@RequiredArgsConstructor
public class UserSettingsController {
    private final UserSettingsService service;

    @GetMapping
    public ResponseEntity<UserSettingsResponse> get(@RequestHeader("X-User-ID") String userId) {
        return ResponseEntity.ok(new UserSettingsResponse(service.getWeightKg(userId)));
    }

    @PutMapping
    public ResponseEntity<UserSettingsResponse> update(
            @RequestHeader("X-User-ID") String userId,
            @Valid @RequestBody UserSettingsRequest request) {
        return ResponseEntity.ok(service.updateWeight(userId, request.weightKg()));
    }
}