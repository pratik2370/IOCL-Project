package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.ServerMetrics;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class MetricsCollectorService {

    private final RestTemplate restTemplate =
            new RestTemplate();

    public ServerMetrics getMetricsFromServer(String ip) {

      try {

    System.out.println("Connecting to: " + ip);

    ServerMetrics metrics =
            restTemplate.getForObject(
                    "http://" + ip + ":8000/agent/metrics",
                    ServerMetrics.class
            );

    System.out.println("Received: " + metrics);

    return metrics;

} catch (Exception e) {

    e.printStackTrace();

    System.out.println(
            "Cannot connect to: " + ip
    );

    return null;
}
    }

   public List<ServerMetrics> getAllServers() {

    List<ServerMetrics> servers =
            new ArrayList<>();

    String[] agents = {
    "http://localhost:9001/agent/metrics",
    "http://localhost:9002/agent/metrics",
    "http://localhost:9003/agent/metrics",
    "http://localhost:9004/agent/metrics"
};

    for (String agentUrl : agents) {

        try {

            ServerMetrics server =
                    restTemplate.getForObject(
                            agentUrl,
                            ServerMetrics.class
                    );

            if (server != null) {

    Map<String, Object> hddRequest =
            new java.util.HashMap<>();

    hddRequest.put(
            "Raw_Read_Error_Rate",
            (double) server.getReadErrorRate());

    hddRequest.put(
            "Start_Stop_Count",
            0.0);

    hddRequest.put(
            "Reallocated_Sector_Count",
            (double) server.getReallocatedSectors());

    hddRequest.put(
            "Seek_Error_Rate",
            (double) server.getSeekErrorRate());

    hddRequest.put(
            "Power_On_Hours",
            (double) server.getPowerOnHours());

    hddRequest.put(
            "Power_Cycle_Count",
            0.0);

    hddRequest.put(
            "Reported_Uncorrectable_Errors",
            (double) server.getOfflineUncorrectable());

    hddRequest.put(
            "Command_Timeout",
            0.0);

    hddRequest.put(
            "Airflow_Temperature",
            (double) server.getTemperature());

    hddRequest.put(
            "Current_Pending_Sector_Count",
            (double) server.getPendingSectors());

    hddRequest.put(
            "UDMA_CRC_Error_Count",
            (double) server.getUdmaCrcErrors());

    try {

        Map<String, Object> hddResponse =
            restTemplate.postForObject(
                    "http://localhost:5000/predict/hdd-failure",
                    hddRequest,
                    Map.class
            );

        if (hddResponse != null) {
            server.setHddStatus(
                (String) hddResponse.get("status"));
            server.setHddPrediction(
                ((Number) hddResponse.get("prediction"))
                        .intValue());
            server.setHddAnomalyScore(
                ((Number) hddResponse.get("anomaly_score"))
                        .doubleValue());
        }

    } catch (Exception ex) {

    ex.printStackTrace();

    }

    servers.add(server);
}

        } catch (Exception e) {

            System.out.println(
                    "Cannot connect to: " + agentUrl
            );
        }
    }

    return servers;
}
}