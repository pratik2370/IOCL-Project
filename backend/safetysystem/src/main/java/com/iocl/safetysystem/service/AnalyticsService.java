package com.iocl.safetysystem.service;

import com.iocl.safetysystem.repository.AlertRepository;
import com.iocl.safetysystem.repository.PredictionRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AnalyticsService {

    private final AlertRepository alertRepository;
    private final PredictionRepository predictionRepository;

    public AnalyticsService(
            AlertRepository alertRepository,
            PredictionRepository predictionRepository) {

        this.alertRepository = alertRepository;
        this.predictionRepository = predictionRepository;
    }

    public Map<String, Object> getAnalytics() {

        Map<String, Object> analytics = new HashMap<>();

        analytics.put(
                "totalAlerts",
                alertRepository.count()
        );

        analytics.put(
                "criticalAlerts",
                alertRepository.countBySeverity("Critical")
        );

        analytics.put(
                "highRiskPredictions",
                predictionRepository.countByServerRisk("HIGH")
        );

        analytics.put(
                "totalPredictions",
                predictionRepository.count()
        );

        return analytics;
    }
}