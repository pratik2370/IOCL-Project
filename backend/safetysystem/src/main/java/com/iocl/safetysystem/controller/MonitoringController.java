package com.iocl.safetysystem.controller;

import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@RestController
@RequestMapping("/api/monitor")
@CrossOrigin("*")
public class MonitoringController {

    @GetMapping("/live")
    public Map<String, Object> getLiveMonitoring() {

        Random random = new Random();

        Map<String, Object> data = new HashMap<>();

        data.put("cpuUsage", 60 + random.nextInt(30));
        data.put("ramUsage", 50 + random.nextInt(40));
        data.put("temperature", 35 + random.nextInt(10));
        data.put("voltage", 220 + random.nextInt(20));
        data.put("networkTraffic", 400 + random.nextInt(200));

        data.put("systemStatus", "RUNNING");

        data.put("timestamp", LocalDateTime.now());

        return data;
    }
}