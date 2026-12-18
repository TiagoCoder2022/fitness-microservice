
package com.fitness.activityservice.service;

import com.fitness.activityservice.dto.ActivityRequest;
import com.fitness.activityservice.dto.ActivityResponse;
import com.fitness.activityservice.dto.CalorieEstimateResponse;
import com.fitness.activityservice.model.Activity;
import com.fitness.activityservice.model.ActivityIntensity;
import com.fitness.activityservice.model.ActivityType;
import com.fitness.activityservice.model.CaloriesSource;
import com.fitness.activityservice.repository.ActivityRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ActivityService {

    private final ActivityRepository activityRepository;
    private final UserValidationService userValidationService;
    private final RabbitTemplate rabbitTemplate;
    private final CalorieCalculator calorieCalculator;
    private final UserSettingsService userSettingsService;

    @Value("${rabbitmq.exchange.name}")
    private String exchange;

    @Value("${rabbitmq.routing.key}")
    private String routingKey;

    public ActivityResponse trackActivity(
            String userId,
            ActivityRequest request) {

        boolean isValidUser = userValidationService.validateUser(userId);

        if (!isValidUser) {
            throw new IllegalArgumentException("Invalid user");
        }

        int calories;
        CaloriesSource source;

        if (request.getCaloriesBurned() != null) {
            // Calorias informadas manualmente
            calories = request.getCaloriesBurned();
            source = CaloriesSource.MANUAL;

        } else {
            // Calorias calculadas pelo backend
            double weightKg = userSettingsService.getWeightKg(userId);

            calories = calorieCalculator.estimate(
                    request.getType(),
                    request.getIntensity(),
                    request.getDuration(),
                    weightKg
            );

            source = CaloriesSource.ESTIMATED;
        }

        Activity activity = Activity.builder()
                .userId(userId)
                .type(request.getType())
                .duration(request.getDuration())
                .caloriesBurned(calories)
                .caloriesSource(source)
                .intensity(request.getIntensity())
                .startTime(request.getStartTime())
                .additionalMetrics(request.getAdditionalMetrics())
                .build();

        Activity savedActivity = activityRepository.save(activity);

        try {
            rabbitTemplate.convertAndSend(exchange, routingKey, savedActivity);
        } catch (Exception e) {
            log.error("Failed to publish activity to RabbitMQ", e);
        }

        return mapToResponse(savedActivity);
    }

    public List<ActivityResponse> getUserActivities(String userId) {
        return activityRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public ActivityResponse getActivityById(
            String userId,
            String activityId
    ) {
        return activityRepository
                .findByIdAndUserId(activityId, userId)
                .map(this::mapToResponse)
                .orElseThrow(() ->
                        new RuntimeException("Activity not found"));
    }

    public CalorieEstimateResponse estimateCalories(
            String userId,
            ActivityType type,
            int duration,
            ActivityIntensity intensity) {

        if (!userValidationService.validateUser(userId)) {
            throw new IllegalArgumentException("Invalid user");
        }

        double weightKg = userSettingsService.getWeightKg(userId);

        int calories = calorieCalculator.estimate(
                type,
                intensity,
                duration,
                weightKg
        );

        return new CalorieEstimateResponse(calories, weightKg);
    }

    private ActivityResponse mapToResponse(Activity activity) {
        ActivityResponse response = new ActivityResponse();

        response.setId(activity.getId());
        response.setUserId(activity.getUserId());
        response.setType(activity.getType());
        response.setDuration(activity.getDuration());
        response.setCaloriesBurned(activity.getCaloriesBurned());
        response.setCaloriesSource(activity.getCaloriesSource());
        response.setIntensity(activity.getIntensity());
        response.setStartTime(activity.getStartTime());
        response.setAdditionalMetrics(activity.getAdditionalMetrics());
        response.setCreatedAt(activity.getCreatedAt());
        response.setUpdatedAt(activity.getUpdatedAt());

        return response;
    }
}
