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
    private int temperature;
    private int powerOnHours;
    private int reallocatedSectors;
    private int pendingSectors;
    private int offlineUncorrectable;
    private int readErrorRate;
    private int seekErrorRate;
    private int spinRetryCount;
    private int udmaCrcErrors;

    private int startStopCount;
    private int powerCycleCount;
    private int commandTimeout;

    public AgentMetrics(
            String serverName,
            String ip,
            int cpu,
            int ram,
            int diskUsage,
            int networkUsage,
            String diskHealth,
            String raidType,
            String faultyDisk,
            int temperature,
            int powerOnHours,
            int reallocatedSectors,
            int pendingSectors,
            int offlineUncorrectable,
            int readErrorRate,
            int seekErrorRate,
            int spinRetryCount,
            int udmaCrcErrors,
            int startStopCount,
            int powerCycleCount,
            int commandTimeout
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
        this.temperature = temperature;
        this.powerOnHours = powerOnHours;
        this.reallocatedSectors = reallocatedSectors;
        this.pendingSectors = pendingSectors;
        this.offlineUncorrectable = offlineUncorrectable;
        this.readErrorRate = readErrorRate;
        this.seekErrorRate = seekErrorRate;
        this.spinRetryCount = spinRetryCount;
        this.udmaCrcErrors = udmaCrcErrors;
        this.startStopCount = startStopCount;
        this.powerCycleCount = powerCycleCount;
        this.commandTimeout = commandTimeout;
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

    public int getTemperature() {
        return temperature;
    }

    public int getPowerOnHours() {
        return powerOnHours;
    }

    public int getReallocatedSectors() {
        return reallocatedSectors;
    }

    public int getPendingSectors() {
        return pendingSectors;
    }

    public int getOfflineUncorrectable() {
        return offlineUncorrectable;
    }

    public int getReadErrorRate() {
        return readErrorRate;
    }

    public int getSeekErrorRate() {
        return seekErrorRate;
    }

    public int getSpinRetryCount() {
        return spinRetryCount;
    }

    public int getUdmaCrcErrors() {
        return udmaCrcErrors;
    }

    public int getStartStopCount() {
        return startStopCount;
    }

    public int getPowerCycleCount() {
        return powerCycleCount;
    }

    public int getCommandTimeout() {
        return commandTimeout;
    }
}