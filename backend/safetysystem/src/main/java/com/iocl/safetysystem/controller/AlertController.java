package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.Alert;
import com.iocl.safetysystem.service.AlertService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
@CrossOrigin("*")
public class AlertController {

    private final AlertService alertService;

    public AlertController(
            AlertService alertService) {

        this.alertService = alertService;
    }

    // GET all alerts
    @GetMapping
    public List<Alert> getAllAlerts() {

        return alertService.getAllAlerts();
    }

    // POST alert
    @PostMapping
    public Alert saveAlert(
            @RequestBody Alert alert) {

        return alertService.saveAlert(alert);
    }

    // GET critical alerts
    @GetMapping("/critical")
    public List<Alert> getCriticalAlerts() {

        return alertService.getCriticalAlerts();
    }

    // GET unresolved alerts
    @GetMapping("/unresolved")
    public List<Alert> getUnresolvedAlerts() {

        return alertService.getUnresolvedAlerts();
    }

    // GET latest alerts
    @GetMapping("/latest")
    public List<Alert> getLatestAlerts() {

        return alertService.getLatestAlerts();
    }

    // RESOLVE alert
    @PutMapping("/{id}/resolve")
    public Alert resolveAlert(
            @PathVariable Long id) {

        return alertService.resolveAlert(id);
    }
}