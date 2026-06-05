package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.ServerMetrics;
import com.iocl.safetysystem.service.MetricsCollectorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/servers")
@CrossOrigin("*")
public class ServerController {

    private final MetricsCollectorService metricsCollectorService;

    public ServerController(
            MetricsCollectorService metricsCollectorService
    ) {
        this.metricsCollectorService = metricsCollectorService;
    }

    @GetMapping("/all")
    public List<ServerMetrics> getAllServers() {

        return metricsCollectorService.getAllServers();
    }
}