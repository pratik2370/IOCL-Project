package com.iocl.safetysystem.controller;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin("*")
public class ReportsController {

    // DAILY REPORT
    @GetMapping("/daily")
    public Map<String, Object> getDailyReport() {

        Map<String, Object> report = new HashMap<>();

        report.put("date", "2026-05-28");
        report.put("totalAlerts", 12);
        report.put("criticalAlerts", 3);
        report.put("averageCpuUsage", 72);
        report.put("averageVoltage", 231);

        return report;
    }

    // VOLTAGE REPORT
    @GetMapping("/voltage")
    public Map<String, Object> getVoltageReport() {

        List<Map<String, Object>> voltageData = new ArrayList<>();

        Map<String, Object> record1 = new HashMap<>();
        record1.put("time", "10:00");
        record1.put("voltage", 228);

        Map<String, Object> record2 = new HashMap<>();
        record2.put("time", "10:05");
        record2.put("voltage", 232);

        voltageData.add(record1);
        voltageData.add(record2);

        Map<String, Object> response = new HashMap<>();
        response.put("data", voltageData);

        return response;
    }

    // PREDICTION REPORT
    @GetMapping("/prediction")
    public Map<String, Object> getPredictionReport() {

        Map<String, Object> report = new HashMap<>();

        report.put("serverRisk", "Medium");
        report.put("voltageRisk", "High");
        report.put("totalPredictions", 24);
        report.put("highRiskEvents", 5);

        return report;
    }
}