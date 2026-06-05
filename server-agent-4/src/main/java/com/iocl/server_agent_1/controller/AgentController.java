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

    int cpu = 40 + random.nextInt(30);

    int ram = 50 + random.nextInt(25);

    int disk = 85 + random.nextInt(15);

    int network = 25 + random.nextInt(30);

    String health =
            disk > 95
                    ? "Warning"
                    : "Healthy";

    return new AgentMetrics(
            "Historian Server",
            "192.168.1.103",
            cpu,
            ram,
            disk,
            network,
            health,
            "RAID 10",
            disk > 95 ? "Disk-5" : "None"
    );
}
}