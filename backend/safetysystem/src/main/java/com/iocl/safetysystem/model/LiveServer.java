package com.iocl.safetysystem.model;

public class LiveServer {

    private String name;
    private String ip;

    private int cpu;
    private int ram;
    private int disk;
    private int networkUsage;

    private String diskHealth;
    private String raidType;
    private String faultyDisk;

    private String status;
    private String prediction;

    public LiveServer(
            String name,
            String ip,
            int cpu,
            int ram,
            int disk,
            int networkUsage,
            String diskHealth,
            String raidType,
            String faultyDisk,
            String status,
            String prediction
    ) {
        this.name = name;
        this.ip = ip;
        this.cpu = cpu;
        this.ram = ram;
        this.disk = disk;
        this.networkUsage = networkUsage;
        this.diskHealth = diskHealth;
        this.raidType = raidType;
        this.faultyDisk = faultyDisk;
        this.status = status;
        this.prediction = prediction;
    }

    public String getName() { return name; }
    public String getIp() { return ip; }

    public int getCpu() { return cpu; }
    public int getRam() { return ram; }
    public int getDisk() { return disk; }

    public int getNetworkUsage() { return networkUsage; }

    public String getDiskHealth() { return diskHealth; }
    public String getRaidType() { return raidType; }
    public String getFaultyDisk() { return faultyDisk; }

    public String getStatus() { return status; }
    public String getPrediction() { return prediction; }
}