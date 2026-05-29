package com.iocl.safetysystem.model;

import jakarta.persistence.*;

@Entity
@Table(name = "threshold_config")
public class ThresholdConfig {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double cpuThreshold;

    private double ramThreshold;

    private double voltageThreshold;

    private double temperatureThreshold;

    public ThresholdConfig() {
    }

    public Long getId() {
        return id;
    }

    public double getCpuThreshold() {
        return cpuThreshold;
    }

    public void setCpuThreshold(double cpuThreshold) {
        this.cpuThreshold = cpuThreshold;
    }

    public double getRamThreshold() {
        return ramThreshold;
    }

    public void setRamThreshold(double ramThreshold) {
        this.ramThreshold = ramThreshold;
    }

    public double getVoltageThreshold() {
        return voltageThreshold;
    }

    public void setVoltageThreshold(double voltageThreshold) {
        this.voltageThreshold = voltageThreshold;
    }

    public double getTemperatureThreshold() {
        return temperatureThreshold;
    }

    public void setTemperatureThreshold(
            double temperatureThreshold) {

        this.temperatureThreshold =
                temperatureThreshold;
    }
}