package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.ServerMetrics;
import com.iocl.safetysystem.service.MetricsCollectorService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/collector")
@CrossOrigin("*")
public class MetricsCollectorController {

    private final MetricsCollectorService service;

    public MetricsCollectorController(
            MetricsCollectorService service
    ) {
        this.service = service;
    }

    @GetMapping("/{ip}")
    public ServerMetrics getMetrics(
            @PathVariable String ip
    ) {

        return service.getMetricsFromServer(ip);
    }
}