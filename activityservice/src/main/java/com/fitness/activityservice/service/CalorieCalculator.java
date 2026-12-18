
package com.fitness.activityservice.service;

import com.fitness.activityservice.model.ActivityIntensity;
import com.fitness.activityservice.model.ActivityType;
import org.springframework.stereotype.Component;

import java.util.EnumMap;
import java.util.Map;

@Component
public class CalorieCalculator {

    private static final Map<ActivityType, Map<ActivityIntensity, Double>> MET =
            new EnumMap<>(ActivityType.class);

    static {
        MET.put(ActivityType.RUNNING, Map.of(
                ActivityIntensity.LIGHT, 6.5,
                ActivityIntensity.MODERATE, 7.5,
                ActivityIntensity.VIGOROUS, 10.5
        ));

        MET.put(ActivityType.WALKING, Map.of(
                ActivityIntensity.LIGHT, 2.8,
                ActivityIntensity.MODERATE, 3.5,
                ActivityIntensity.VIGOROUS, 4.8
        ));

        MET.put(ActivityType.CYCLING, Map.of(
                ActivityIntensity.LIGHT, 4.3,
                ActivityIntensity.MODERATE, 7.0,
                ActivityIntensity.VIGOROUS, 10.0
        ));

        MET.put(ActivityType.SWIMMING, Map.of(
                ActivityIntensity.LIGHT, 4.8,
                ActivityIntensity.MODERATE, 5.8,
                ActivityIntensity.VIGOROUS, 9.8
        ));

        MET.put(ActivityType.WEIGHT_TRAINING, Map.of(
                ActivityIntensity.LIGHT, 3.5,
                ActivityIntensity.MODERATE, 5.0,
                ActivityIntensity.VIGOROUS, 6.0
        ));

        MET.put(ActivityType.YOGA, Map.of(
                ActivityIntensity.LIGHT, 2.3,
                ActivityIntensity.MODERATE, 2.7,
                ActivityIntensity.VIGOROUS, 4.0
        ));

        MET.put(ActivityType.HIIT, Map.of(
                ActivityIntensity.LIGHT, 5.0,
                ActivityIntensity.MODERATE, 7.0,
                ActivityIntensity.VIGOROUS, 11.0
        ));

        MET.put(ActivityType.STRETCHING, Map.of(
                ActivityIntensity.LIGHT, 2.3,
                ActivityIntensity.MODERATE, 2.3,
                ActivityIntensity.VIGOROUS, 2.3
        ));
    }

    public int estimate(
            ActivityType type,
            ActivityIntensity intensity,
            int durationMinutes,
            double weightKg
    ) {
        if (type == null || intensity == null) {
            throw new IllegalArgumentException(
                    "Activity type and intensity are required"
            );
        }

        if (durationMinutes <= 0 || weightKg <= 0
                || !Double.isFinite(weightKg)) {
            throw new IllegalArgumentException(
                    "Duration and weight must be positive"
            );
        }

        double met = MET.getOrDefault(type, Map.of())
                .getOrDefault(intensity, 0.0);

        if (met <= 0) {
            throw new IllegalArgumentException(
                    "MET value not configured for activity: " + type
            );
        }

        double calories = (met * 3.5 * weightKg * durationMinutes) / 200.0;

        return (int) Math.round(calories);
    }
}
