
package com.fitness.activityservice.service;

import com.fitness.activityservice.dto.UserSettingsResponse;
import com.fitness.activityservice.model.UserSettings;
import com.fitness.activityservice.repository.UserSettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserSettingsService {

    private static final double DEFAULT_WEIGHT_KG = 70.0;
    private static final double MIN_WEIGHT_KG = 20.0;
    private static final double MAX_WEIGHT_KG = 300.0;

    private final UserSettingsRepository repository;

    public UserSettingsResponse getSettings(String userId) {
        return repository.findByUserId(userId)
                .filter(s -> s.getWeightKg() != null)
                .map(s -> new UserSettingsResponse(s.getWeightKg(), true))
                .orElse(new UserSettingsResponse(DEFAULT_WEIGHT_KG, false));
    }

    public double getWeightKg(String userId) {
        return repository.findByUserId(userId)
                .map(UserSettings::getWeightKg)
                .orElse(DEFAULT_WEIGHT_KG);
    }

    public UserSettingsResponse updateWeight(String userId, double weightKg) {
        validateWeight(weightKg);

        UserSettings settings = repository.findByUserId(userId)
                .orElseGet(() -> UserSettings.builder()
                        .userId(userId)
                        .build());

        settings.setWeightKg(weightKg);
        repository.save(settings);

        return new UserSettingsResponse(weightKg, true);
    }

    private void validateWeight(double weightKg) {
        if (!Double.isFinite(weightKg)
                || weightKg < MIN_WEIGHT_KG
                || weightKg > MAX_WEIGHT_KG) {
            throw new IllegalArgumentException(
                    "Weight must be between 20 and 300 kg"
            );
        }
    }
}
