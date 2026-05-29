package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.Alert;
import com.iocl.safetysystem.model.HealthData;
import com.iocl.safetysystem.repository.AlertRepository;
import org.springframework.stereotype.Service;

@Service
public class AlertEngineService {

    private final AlertRepository alertRepository;

    public AlertEngineService(
            AlertRepository alertRepository) {

        this.alertRepository = alertRepository;
    }

    public void analyzeHealthData(HealthData data) {

        // CPU ALERT
        if (data.getCpuUsage() > 90) {

            Alert alert = new Alert();

            alert.setAlertType("CPU Overload");

            alert.setLocation("Server Room");

            alert.setSeverity("Critical");

            alert.setMessage(
                    "CPU usage crossed 90%"
            );

            alertRepository.save(alert);
        }

        // RAM ALERT
        if (data.getRamUsage() > 85) {

            Alert alert = new Alert();

            alert.setAlertType("RAM Overload");

            alert.setLocation("Server Room");

            alert.setSeverity("Critical");

            alert.setMessage(
                    "RAM usage crossed 85%"
            );

            alertRepository.save(alert);
        }

        // VOLTAGE ALERT
        if (data.getVoltage() > 250) {

            Alert alert = new Alert();

            alert.setAlertType("Voltage Surge");

            alert.setLocation("Power Unit");

            alert.setSeverity("Critical");

            alert.setMessage(
                    "Voltage crossed safe threshold"
            );

            alertRepository.save(alert);
        }

        // TEMPERATURE ALERT
        if (data.getTemperature() > 45) {

            Alert alert = new Alert();

            alert.setAlertType("High Temperature");

            alert.setLocation("Server Room");

            alert.setSeverity("Critical");

            alert.setMessage(
                    "Temperature crossed 45°C"
            );

            alertRepository.save(alert);
        }
    }
}