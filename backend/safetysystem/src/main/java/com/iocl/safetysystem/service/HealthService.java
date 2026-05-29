package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.HealthData;
import com.iocl.safetysystem.repository.HealthRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HealthService {

    private final HealthRepository healthRepository;

    private final AlertEngineService alertEngineService;

    private final LiveMonitoringService liveMonitoringService;

    public HealthService(
            HealthRepository healthRepository,
            AlertEngineService alertEngineService,
            LiveMonitoringService liveMonitoringService) {

        this.healthRepository = healthRepository;
        this.alertEngineService = alertEngineService;
        this.liveMonitoringService = liveMonitoringService;
    }

    // GET all health data
    public List<HealthData> getAllHealthData() {

        return healthRepository.findAll();
    }

    // SAVE health data
    public HealthData saveHealthData(
            HealthData data) {

        // SAVE DATA
        HealthData savedData =
                healthRepository.save(data);

        // GENERATE ALERTS
        alertEngineService.analyzeHealthData(savedData);

        // SEND LIVE DATA TO WEBSOCKET
        liveMonitoringService.sendHealthData(savedData);

        return savedData;
    }
}