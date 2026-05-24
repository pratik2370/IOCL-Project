package com.iocl.safetysystem.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class HealthData {

    @Id
    private int id;

    private int employeeId;

    private int heartRate;

    private double temperature;

    private int oxygenLevel;

    private String status;

    private String safetyStatus;

    public HealthData() {
    }

    public HealthData(int id,
                      int employeeId,
                      int heartRate,
                      double temperature,
                      int oxygenLevel,
                      String status) {

        this.id = id;
        this.employeeId = employeeId;
        this.heartRate = heartRate;
        this.temperature = temperature;
        this.oxygenLevel = oxygenLevel;
        this.status = status;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(int employeeId) {
        this.employeeId = employeeId;
    }

    public int getHeartRate() {
        return heartRate;
    }

    public void setHeartRate(int heartRate) {
        this.heartRate = heartRate;
    }

    public double getTemperature() {
        return temperature;
    }

    public void setTemperature(double temperature) {
        this.temperature = temperature;
    }

    public int getOxygenLevel() {
        return oxygenLevel;
    }

    public void setOxygenLevel(int oxygenLevel) {
        this.oxygenLevel = oxygenLevel;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getSafetyStatus() {
    return safetyStatus;
    }

    public void setSafetyStatus(String safetyStatus) {
    this.safetyStatus = safetyStatus;
    }
}