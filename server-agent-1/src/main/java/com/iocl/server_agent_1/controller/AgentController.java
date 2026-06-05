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

        int cpu = 20 + random.nextInt(70);

        int ram = 30 + random.nextInt(60);

        int disk = 60 + random.nextInt(35);

        String health =
                disk > 90
                        ? "Warning"
                        : "Healthy";

     int network =
        20 + random.nextInt(70);

return new AgentMetrics(
        "Refinery Main Server",
        "192.168.1.4",
        cpu,
        ram,
        disk,
        network,
        health,
        "RAID 5",
        "None"
);
    }
}