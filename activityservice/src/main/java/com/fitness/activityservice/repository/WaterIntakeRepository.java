package com.fitness.activityservice.repository;

import com.fitness.activityservice.model.WaterIntake;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface WaterIntakeRepository extends MongoRepository<WaterIntake, String> {
    @Query("{ 'userId': ?0, 'consumedAt': { $gte: ?1, $lt: ?2 } }")
    List<WaterIntake> findInRange(String userId, LocalDateTime start, LocalDateTime end);
}
