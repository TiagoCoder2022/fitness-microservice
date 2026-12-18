
package com.fitness.activityservice.dto;

import com.fitness.activityservice.model.ActivityIntensity;
import com.fitness.activityservice.model.ActivityType;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Map;

@Data
public class ActivityRequest {

    @NotNull
    private ActivityType type;

    @NotNull
    @Positive
    @Max(1440)
    private Integer duration;

    @Positive
    private Integer caloriesBurned;

    private LocalDateTime startTime;

    private Map<String, Object> additionalMetrics;

    @NotNull
    private ActivityIntensity intensity;
}
