package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.Alert;
import com.iocl.safetysystem.repository.AlertRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlertService {

    private final AlertRepository alertRepository;

    public AlertService(
            AlertRepository alertRepository) {

        this.alertRepository = alertRepository;
    }

    // GET all alerts
    public List<Alert> getAllAlerts() {

        return alertRepository.findAll();
    }

    // SAVE alert
    public Alert saveAlert(Alert alert) {

        return alertRepository.save(alert);
    }

    // GET critical alerts
    public List<Alert> getCriticalAlerts() {

        return alertRepository.findBySeverity("Critical");
    }

    // GET unresolved alerts
    public List<Alert> getUnresolvedAlerts() {

        return alertRepository.findByResolved(false);
    }

    // GET latest alerts
    public List<Alert> getLatestAlerts() {

        return alertRepository
                .findTop5ByOrderByTimestampDesc();
    }

    // RESOLVE alert
    public Alert resolveAlert(Long id) {

        Alert alert =
                alertRepository.findById(id)
                        .orElseThrow();

        alert.setResolved(true);

        return alertRepository.save(alert);
    }
}