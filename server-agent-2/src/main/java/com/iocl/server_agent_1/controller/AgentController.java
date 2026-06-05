package com.iocl.server_agent_1.controller;

import com.iocl.server_agent_1.model.AgentMetrics;
import org.springframework.web.bind.annotation.*;

import java.util.Random;

@RestController
@RequestMapping("/agent")
@CrossOrigin("*")
public class AgentController {

    private final Random random =
            new Random();

    @GetMapping("/metrics")
    public AgentMetrics getMetrics() {

        int cpu = 30 + random.nextInt(40);

        int ram = 60 + random.nextInt(35);

        int disk = 70 + random.nextInt(20);

        String health =
                disk > 90
                        ? "Warning"
                        : "Healthy";

     int network =
        30 + random.nextInt(40);

return new AgentMetrics(
        "Database Server",
        "192.168.1.101",
        cpu,
        ram,
        disk,
        network,
        health,
        "RAID 1",
        "None"
);
    }
}