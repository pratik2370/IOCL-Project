package com.iocl.safetysystem.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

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

        Map<String, Object> hddRequest =
        new HashMap<>();

hddRequest.put(
        "Raw_Read_Error_Rate",
        ((Number) agentData.get("readErrorRate")).doubleValue()
);

hddRequest.put(
        "Start_Stop_Count",
        ((Number) agentData.get("startStopCount")).doubleValue()
);

hddRequest.put(
        "Reallocated_Sector_Count",
        ((Number) agentData.get("reallocatedSectors")).doubleValue()
);

hddRequest.put(
        "Seek_Error_Rate",
        ((Number) agentData.get("seekErrorRate")).doubleValue()
);

hddRequest.put(
        "Power_On_Hours",
        ((Number) agentData.get("powerOnHours")).doubleValue()
);

hddRequest.put(
        "Power_Cycle_Count",
        ((Number) agentData.get("powerCycleCount")).doubleValue()
);

hddRequest.put(
        "Reported_Uncorrectable_Errors",
        ((Number) agentData.get("offlineUncorrectable")).doubleValue()
);

hddRequest.put(
        "Command_Timeout",
        ((Number) agentData.get("commandTimeout")).doubleValue()
);

hddRequest.put(
        "Airflow_Temperature",
        ((Number) agentData.get("temperature")).doubleValue()
);

hddRequest.put(
        "Current_Pending_Sector_Count",
        ((Number) agentData.get("pendingSectors")).doubleValue()
);

hddRequest.put(
        "UDMA_CRC_Error_Count",
        ((Number) agentData.get("udmaCrcErrors")).doubleValue()
);

Map<String, Object> hddResponse =
        restTemplate.postForObject(
                "http://localhost:5000/predict/hdd-failure",
                hddRequest,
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
        response.put("hddStatus",hddResponse.get("status"));

        response.put("hddPrediction",hddResponse.get("prediction"));
        response.put("hddAnomalyScore",hddResponse.get("anomaly_score"));
        response.put("modelUsed","Isolation Forest + XGBoost");
        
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