package com.iocl.safetysystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.iocl.safetysystem.model.Alert;
import com.iocl.safetysystem.repository.AlertRepository;

@RestController
@RequestMapping("/alerts")
public class AlertController {

    @Autowired
    private AlertRepository repository;

    // Add Alert
    @PostMapping
    public String addAlert(
            @RequestBody Alert alert) {

        repository.save(alert);

        return "Emergency Alert Added";
    }

    // Get All Alerts
    @GetMapping
    public List<Alert> getAllAlerts() {

        return repository.findAll();
    }
}