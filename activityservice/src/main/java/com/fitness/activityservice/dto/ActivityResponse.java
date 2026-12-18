package com.fitness.activityservice.dto;

import com.fitness.activityservice.model.ActivityIntensity;
import com.fitness.activityservice.model.ActivityType;
import com.fitness.activityservice.model.CaloriesSource;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Map;

@Data
public class ActivityResponse {

    private String id;
    private String userId;
    private ActivityType type;
    private ActivityIntensity intensity;
    private Integer duration;
    private Integer caloriesBurned;
    private CaloriesSource caloriesSource;
    private LocalDateTime startTime;
    private Map<String, Object> additionalMetrics;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
