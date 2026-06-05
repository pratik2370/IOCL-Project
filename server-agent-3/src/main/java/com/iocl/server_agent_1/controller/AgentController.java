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

    int cpu = 80 + random.nextInt(20);

    int ram = 75 + random.nextInt(20);

    int disk = 70 + random.nextInt(15);

    int network = 70 + random.nextInt(25);

    return new AgentMetrics(
            "SCADA Server",
            "192.168.1.102",
            cpu,
            ram,
            disk,
            network,
            "Critical",
            "RAID 5",
            "Disk-2"
    );
}
}