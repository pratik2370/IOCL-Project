package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.ServerMetrics;
import com.iocl.safetysystem.service.MetricsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/agent")
@CrossOrigin("*")
public class AgentController {

    private final MetricsService metricsService;

    public AgentController(MetricsService metricsService) {
        this.metricsService = metricsService;
    }

    @GetMapping("/metrics")
    public ServerMetrics getMetrics() {
        return metricsService.getMetrics();
    }
}