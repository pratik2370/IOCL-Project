package com.iocl.safetysystem.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "power_data")
public class PowerData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double voltage;

    private double currentLoad;

    private double upsBattery;

    private double frequency;

    private String status;

    private LocalDateTime timestamp = LocalDateTime.now();

    public PowerData() {
    }

    public Long getId() {
        return id;
    }

    public double getVoltage() {
        return voltage;
    }

    public void setVoltage(double voltage) {
        this.voltage = voltage;
    }

    public double getCurrentLoad() {
        return currentLoad;
    }

    public void setCurrentLoad(double currentLoad) {
        this.currentLoad = currentLoad;
    }

    public double getUpsBattery() {
        return upsBattery;
    }

    public void setUpsBattery(double upsBattery) {
        this.upsBattery = upsBattery;
    }

    public double getFrequency() {
        return frequency;
    }

    public void setFrequency(double frequency) {
        this.frequency = frequency;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }
}