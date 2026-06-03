package com.iocl.safetysystem.model;

public class LiveServer {

    private String name;
    private String ip;
    private int cpu;
    private int ram;
    private int disk;
    private String status;
    private String prediction;

    public LiveServer(
            String name,
            String ip,
            int cpu,
            int ram,
            int disk,
            String status,
            String prediction) {

        this.name = name;
        this.ip = ip;
        this.cpu = cpu;
        this.ram = ram;
        this.disk = disk;
        this.status = status;
        this.prediction = prediction;
    }

    public String getName() { return name; }
    public String getIp() { return ip; }
    public int getCpu() { return cpu; }
    public int getRam() { return ram; }
    public int getDisk() { return disk; }
    public String getStatus() { return status; }
    public String getPrediction() { return prediction; }
}