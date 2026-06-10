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

    private int temperature;
    private int powerOnHours;
    private int reallocatedSectors;
    private int pendingSectors;
    private int offlineUncorrectable;
    private int readErrorRate;
    private int seekErrorRate;
    private int spinRetryCount;
    private int udmaCrcErrors;
    private String serverRisk;
    private int serverConfidence;
    private Double predictedCPU;
    private Double predictedRAM;
    private Double predictedStorage;
    private String hddStatus;
    private Integer hddPrediction;
    private Double hddAnomalyScore;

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
        String faultyDisk,
        int temperature,
        int powerOnHours,
        int reallocatedSectors,
        int pendingSectors,
        int offlineUncorrectable,
        int readErrorRate,
        int seekErrorRate,
        int spinRetryCount,
        int udmaCrcErrors
)   {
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
    public int getTemperature() { return temperature; }
    public int getPowerOnHours() { return powerOnHours; }
    public int getReallocatedSectors() { return reallocatedSectors; }
    public int getPendingSectors() { return pendingSectors; }
    public int getOfflineUncorrectable() { return offlineUncorrectable; }
    public int getReadErrorRate() { return readErrorRate; }
    public int getSeekErrorRate() { return seekErrorRate; }
    public int getSpinRetryCount() { return spinRetryCount; }
    public int getUdmaCrcErrors() { return udmaCrcErrors; }
    public String getServerRisk() { return serverRisk; }
    public void setServerRisk(String serverRisk) { this.serverRisk = serverRisk; }
    public int getServerConfidence() { return serverConfidence; }
    public void setServerConfidence(int serverConfidence) { this.serverConfidence = serverConfidence; }
    public Double getPredictedCPU() { return predictedCPU; }public void setPredictedCPU(Double predictedCPU) { this.predictedCPU = predictedCPU; }
    public Double getPredictedRAM() { return predictedRAM; }
    public void setPredictedRAM(Double predictedRAM) { this.predictedRAM = predictedRAM; }
    public Double getPredictedStorage() { return predictedStorage; }
    public void setPredictedStorage(Double predictedStorage) { this.predictedStorage = predictedStorage; }
    public String getHddStatus() { return hddStatus; }
    public void setHddStatus(String hddStatus) { this.hddStatus = hddStatus; }
    public Integer getHddPrediction() { return hddPrediction; }
    public void setHddPrediction(Integer hddPrediction) { this.hddPrediction = hddPrediction; }
    public Double getHddAnomalyScore() { return hddAnomalyScore; }
    public void setHddAnomalyScore(Double hddAnomalyScore) { this.hddAnomalyScore = hddAnomalyScore; }
}