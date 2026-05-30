package com.iocl.safetysystem.dto;

import java.util.List;

public class PredictionResponse {

    private String serverRisk;
    private String voltageRisk;
    private int serverConfidence;
    private int voltageConfidence;
    private String modelUsed;
    private String recommendation;
    private List<String> reasons;

    public PredictionResponse(
            String serverRisk,
            String voltageRisk,
            int serverConfidence,
            int voltageConfidence,
            String modelUsed,
            String recommendation,
            List<String> reasons) {

        this.serverRisk = serverRisk;
        this.voltageRisk = voltageRisk;
        this.serverConfidence = serverConfidence;
        this.voltageConfidence = voltageConfidence;
        this.modelUsed = modelUsed;
        this.recommendation = recommendation;
        this.reasons = reasons;
    }

    public String getServerRisk() { return serverRisk; }
    public String getVoltageRisk() { return voltageRisk; }
    public int getServerConfidence() { return serverConfidence; }
    public int getVoltageConfidence() { return voltageConfidence; }
    public String getModelUsed() { return modelUsed; }
    public String getRecommendation() { return recommendation; }
    public List<String> getReasons() { return reasons; }
}