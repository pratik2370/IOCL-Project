package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.ServerMetrics;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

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