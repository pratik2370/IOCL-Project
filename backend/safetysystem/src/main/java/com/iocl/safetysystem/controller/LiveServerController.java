package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.LiveServer;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/live-servers")
@CrossOrigin("*")
public class LiveServerController {

    @GetMapping
    public List<LiveServer> getServers() {

        return List.of(

                new LiveServer(
                        "Refinery Main App Server",
                        "192.168.10.21",
                        92,
                        88,
                        81,
                        "Critical",
                        "Server overload likely in next 8 minutes"
                ),

                new LiveServer(
                        "SCADA Data Logging Server",
                        "192.168.10.45",
                        86,
                        83,
                        79,
                        "Warning",
                        "High memory utilization"
                ),

                new LiveServer(
                        "Backup Server",
                        "192.168.10.88",
                        42,
                        55,
                        95,
                        "Healthy",
                        "Stable"
                )
        );
    }
}