package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.HealthData;
import com.iocl.safetysystem.service.HealthService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/health")
@CrossOrigin("*")
public class HealthController {

    private final HealthService healthService;

    public HealthController(
            HealthService healthService) {

        this.healthService = healthService;
    }

    // GET all health data
    @GetMapping
    public List<HealthData> getAllHealthData() {

        return healthService.getAllHealthData();
    }

    // SAVE health data
    @PostMapping
    public HealthData saveHealthData(
            @RequestBody HealthData data) {

        return healthService.saveHealthData(data);
    }
}