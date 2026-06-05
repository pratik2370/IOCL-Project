package com.iocl.server_agent_1.model;

public class AgentMetrics {

    private String serverName;
    private String ip;

    private int cpu;
    private int ram;
    private int diskUsage;
    private int networkUsage;

    private String diskHealth;
    private String raidType;
    private String faultyDisk;

    public AgentMetrics(
            String serverName,
            String ip,
            int cpu,
            int ram,
            int diskUsage,
            int networkUsage,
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

    public String getServerName() {
        return serverName;
    }

    public String getIp() {
        return ip;
    }

    public int getCpu() {
        return cpu;
    }

    public int getRam() {
        return ram;
    }

    public int getDiskUsage() {
        return diskUsage;
    }

    public int getNetworkUsage() {
        return networkUsage;
    }

    public String getDiskHealth() {
        return diskHealth;
    }

    public String getRaidType() {
        return raidType;
    }

    public String getFaultyDisk() {
        return faultyDisk;
    }
}