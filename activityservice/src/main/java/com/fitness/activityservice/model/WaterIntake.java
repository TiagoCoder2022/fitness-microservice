package com.fitness.activityservice.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "water_intakes")
@CompoundIndex(def = "{'userId': 1, 'consumedAt': 1}")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WaterIntake {
    @Id
    private String id;
    private String userId;
    private Integer amountMl;
    private LocalDateTime consumedAt;
}
