package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.HealthData;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class LiveMonitoringService {

    private final SimpMessagingTemplate messagingTemplate;

    public LiveMonitoringService(
            SimpMessagingTemplate messagingTemplate) {

        this.messagingTemplate = messagingTemplate;
    }

    // SEND live health data
    public void sendHealthData(
            HealthData data) {

        messagingTemplate.convertAndSend(
                "/topic/health",
                data
        );
    }
}