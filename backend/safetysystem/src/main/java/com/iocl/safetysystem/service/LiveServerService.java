package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.LiveServer;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LiveServerService {

    public List<LiveServer> getServers() {

        return List.of(

    new LiveServer(
        "Refinery Main App Server",
        "192.168.10.21",
        92,
        88,
        81,
        85,
        "Warning",
        "RAID 5",
        "Disk-2",
        "Critical",
        "Server overload likely in next 8 minutes"
    ),

    new LiveServer(
        "SCADA Data Logging Server",
        "192.168.10.45",
        86,
        83,
        79,
        72,
        "Healthy",
        "RAID 1",
        "None",
        "Warning",
        "High memory utilization"
    ),

    new LiveServer(
        "Backup Server",
        "192.168.10.88",
        42,
        55,
        95,
        30,
        "Healthy",
        "RAID 10",
        "None",
        "Healthy",
        "Stable"
    )
);
    }
}