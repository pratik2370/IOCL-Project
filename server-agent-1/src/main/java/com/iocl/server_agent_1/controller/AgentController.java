package com.iocl.server_agent_1.controller;

import java.util.Random;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iocl.server_agent_1.model.AgentMetrics;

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

        int temperature = 30 + random.nextInt(25);
        int powerOnHours = 1000 + random.nextInt(20000);
        int reallocatedSectors = random.nextInt(20);
        int pendingSectors = random.nextInt(5);
        int offlineUncorrectable = random.nextInt(3);
        int readErrorRate = random.nextInt(50);
        int seekErrorRate = random.nextInt(30);
        int spinRetryCount = random.nextInt(2);
        int udmaCrcErrors = random.nextInt(10);
        int startStopCount = random.nextInt(5000);
        int powerCycleCount = random.nextInt(1000);
        int commandTimeout = random.nextInt(10);
        
        return new AgentMetrics(
                "Refinery Main Server",
                "192.168.1.4",
                cpu,
                ram,
                disk,
                network,
                health,
                "RAID 5",
                health.equals("Critical")
                        ? "Disk-2"
                        : "None",
                temperature,
                powerOnHours,
                reallocatedSectors,
                pendingSectors,
                offlineUncorrectable,
                readErrorRate,
                seekErrorRate,
                spinRetryCount,
                udmaCrcErrors,
                startStopCount,
                powerCycleCount,
                commandTimeout
        );
    }
}