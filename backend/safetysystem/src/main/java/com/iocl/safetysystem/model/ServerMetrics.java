package com.iocl.safetysystem.model;

public class ServerMetrics {

    private String serverName;
    private String ip;

    private double cpu;
    private double ram;
    private double diskUsage;
    private double networkUsage;

    private String diskHealth;
    private String raidType;
    private String faultyDisk;

    public ServerMetrics() {
    }

    public ServerMetrics(
            String serverName,
            String ip,
            double cpu,
            double ram,
            double diskUsage,
            double networkUsage,
            String diskHealth,
            String raidType,
            String faultyDisk
    ) {
        this.serverName = serverName;
        this.ip = ip;
        this.cpu = cpu;
        this.ram = ram;
        this.diskUsage = diskUsage;
        this.networkUsage = networkUsage;
        this.diskHealth = diskHealth;
        this.raidType = raidType;
        this.faultyDisk = faultyDisk;
    }

    public String getServerName() { return serverName; }
    public String getIp() { return ip; }
    public double getCpu() { return cpu; }
    public double getRam() { return ram; }
    public double getDiskUsage() { return diskUsage; }
    public double getNetworkUsage() { return networkUsage; }
    public String getDiskHealth() { return diskHealth; }
    public String getRaidType() { return raidType; }
    public String getFaultyDisk() { return faultyDisk; }
}