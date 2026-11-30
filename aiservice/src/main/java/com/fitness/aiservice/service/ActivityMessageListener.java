package com.fitness.aiservice.service;

import com.fitness.aiservice.model.Activity;
import com.fitness.aiservice.model.Recommendation;
import com.fitness.aiservice.repository.RecommendationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Slf4j
@RequiredArgsConstructor
public class ActivityMessageListener {

    private final ActivityAIService aiService;
    private final RecommendationRepository recommendationRepository;

    @RabbitListener(queues = "activity.queue")
    @Transactional
    public void processActivity(Activity activity) {
        log.info("Received activity for processing: id={}, userId={}, type={}",
                activity.getId(), activity.getUserId(), activity.getType());

        try {
            Recommendation recommendation = aiService.generateRecommendation(activity);
            Recommendation saved = recommendationRepository.save(recommendation);

            log.info("Recommendation saved successfully: id={}, activityId={}",
                    saved.getId(), activity.getId());

        } catch (Exception e) {
            log.error("Failed to process activity: id={}", activity.getId(), e);
            throw new RuntimeException("Error processing activity " + activity.getId(), e);
        }
    }
}

//--------------------> 05:50