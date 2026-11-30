package com.fitness.aiservice.service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    private final Client geminiClient;

    @Value("${gemini.model.default}")
    private String modelName;

    public GeminiService(Client geminiClient) {
        this.geminiClient = geminiClient;
    }

    public String getAnswer(String prompt) {
        GenerateContentResponse response = geminiClient.models.generateContent(
                modelName,
                prompt,
                null
        );
        return response.text();
    }

}
