package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.ServerMetrics;
import com.iocl.safetysystem.service.MetricsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/server")
@CrossOrigin("*")
public class MetricsController {

    private final MetricsService metricsService;

    public MetricsController(
            MetricsService metricsService
    ) {
        this.metricsService = metricsService;
    }

    @GetMapping("/metrics")
    public ServerMetrics getMetrics() {

        return metricsService.getMetrics();
    }
}