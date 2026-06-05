package com.iocl.safetysystem.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class MLService {

    private final RestTemplate restTemplate = new RestTemplate();

    private final java.util.List<Double> cpuHistory =
        new java.util.ArrayList<>();

    private final java.util.List<Double> ramHistory =
        new java.util.ArrayList<>();

    private final java.util.List<Double> diskHistory =
        new java.util.ArrayList<>();


    public Map<String, Object> getServerRiskPrediction() {

        String agentUrl =
                "http://localhost:9001/agent/metrics";

        Map<String, Object> agentData =
                restTemplate.getForObject(
                        agentUrl,
                        Map.class
                );

        String mlUrl =
                "http://localhost:5000/predict/server-risk";

        double cpu =
                ((Number) agentData.get("cpu")).doubleValue();

        double ram =
                ((Number) agentData.get("ram")).doubleValue();

        double disk =
                ((Number) agentData.get("diskUsage")).doubleValue();

        double network =
                ((Number) agentData.get("networkUsage")).doubleValue();

        cpuHistory.add(cpu);
        ramHistory.add(ram);
        diskHistory.add(disk);

        if (cpuHistory.size() > 10)
            cpuHistory.remove(0);

        if (ramHistory.size() > 10)
            ramHistory.remove(0);

        if (diskHistory.size() > 10)
            diskHistory.remove(0);

        Map<String, Object> request = new HashMap<>();

        request.put("CPU_Usage", cpu);
        request.put("Memory_Usage", ram);
        request.put("Disk_IO", disk);
        request.put("Network_IO", network);

        request.put("CPU_Memory", cpu * ram);
        request.put("CPU_Disk", cpu * disk);

        request.put(
                "System_Load",
                (cpu + ram + disk + network) / 4.0
        );

        request.put("Workload_Type_Backup", 0);
        request.put("Workload_Type_Crypto_Mining", 0);
        request.put("Workload_Type_Database_Query", 1);
        request.put("Workload_Type_Video_Streaming", 0);
        request.put("Workload_Type_Web_Service", 0);

        Map<String, Object> mlResponse =
                restTemplate.postForObject(
                        mlUrl,
                        request,
                        Map.class
                );

        Map<String, Object> forecastResponse = null;

        if (cpuHistory.size() == 10) {

        String forecastUrl =
            "http://localhost:5000/predict/load-forecast";

        Map<String, Object> forecastRequest =
            new HashMap<>();

        forecastRequest.put(
            "cpu_history",
            cpuHistory
        );

        forecastRequest.put(
            "memory_history",
            ramHistory
        );

        forecastRequest.put(
            "disk_history",
            diskHistory
        );

        forecastResponse =
            restTemplate.postForObject(
                    forecastUrl,
                    forecastRequest,
                    Map.class
            );
    }

        int prediction =
                ((Number) mlResponse.get("prediction")).intValue();

        String serverRisk =
                prediction == 1 ? "HIGH" : "LOW";

        int confidence =
                prediction == 1 ? 90 : 75;

        Map<String, Object> response =
                new HashMap<>();

        response.put("serverRisk", serverRisk);
        response.put("serverConfidence", confidence);

        response.put(
                "modelUsed",
                "Isolation Forest + XGBoost"
        );

        response.put(
                "recommendation",
                prediction == 1
                        ? "Investigate CPU, RAM and storage load immediately."
                        : "System operating within acceptable limits."
        );

        response.put(
                "reasons",
                new String[]{
                        "CPU Usage = " + cpu + "%",
                        "RAM Usage = " + ram + "%",
                        "Disk Usage = " + disk + "%",
                        "Network Usage = " + network + "%"
                }
        );
        if (forecastResponse != null) {

        Map<String, Object> cpuForecast =
            (Map<String, Object>)
                    forecastResponse.get(
                            "cpu_forecast");

        Map<String, Object> memoryForecast =
            (Map<String, Object>)
                    forecastResponse.get(
                            "memory_forecast");

        Map<String, Object> storageForecast =
            (Map<String, Object>)
                    forecastResponse.get(
                            "storage_forecast");

        response.put(
            "predictedCPU",
            cpuForecast.get("ensemble")
        );

        response.put(
            "predictedRAM",
            memoryForecast.get("ensemble")
     );

        response.put(
            "predictedStorage",
            storageForecast.get("ensemble")
        );
    }
        return response;
    }
}