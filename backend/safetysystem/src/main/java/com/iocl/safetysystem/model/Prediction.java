package com.iocl.safetysystem.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "predictions")
public class Prediction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String serverRisk;

    private String voltageRisk;

    private int confidence;

    private String modelUsed;

    @Column(length = 2000)
    private String recommendation;

    @Column(length = 3000)
    private String reasons;

    private LocalDateTime timestamp =
            LocalDateTime.now();

    public Prediction() {
    }

    public Long getId() {
        return id;
    }

    public String getServerRisk() {
        return serverRisk;
    }

    public void setServerRisk(String serverRisk) {
        this.serverRisk = serverRisk;
    }

    public String getVoltageRisk() {
        return voltageRisk;
    }

    public void setVoltageRisk(String voltageRisk) {
        this.voltageRisk = voltageRisk;
    }

    public int getConfidence() {
        return confidence;
    }

    public void setConfidence(int confidence) {
        this.confidence = confidence;
    }

    public String getModelUsed() {
        return modelUsed;
    }

    public void setModelUsed(String modelUsed) {
        this.modelUsed = modelUsed;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(
            String recommendation) {

        this.recommendation = recommendation;
    }

    public String getReasons() {
        return reasons;
    }

    public void setReasons(String reasons) {
        this.reasons = reasons;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }
}