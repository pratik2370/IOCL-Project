package com.iocl.safetysystem.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class MLService {

    private final RestTemplate restTemplate = new RestTemplate();

    public Map<String, Object> getServerRiskPrediction() {

        String url = "http://localhost:5000/predict/server-risk";

        Map<String, Object> request = new HashMap<>();

        request.put("CPU_Usage", 91);
        request.put("Memory_Usage", 89);
        request.put("Disk_IO", 81);
        request.put("Network_IO", 80);

        request.put("CPU_Memory", 8099);
        request.put("CPU_Disk", 7371);
        request.put("System_Load", 85);

        request.put("Workload_Type_Backup", 0);
        request.put("Workload_Type_Crypto_Mining", 0);
        request.put("Workload_Type_Database_Query", 1);
        request.put("Workload_Type_Video_Streaming", 0);
        request.put("Workload_Type_Web_Service", 0);

        return restTemplate.postForObject(
                url,
                request,
                Map.class
        );
    }
}