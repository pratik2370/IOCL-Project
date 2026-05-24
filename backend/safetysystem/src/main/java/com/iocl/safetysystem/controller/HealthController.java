package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.repository.AlertRepository;
import com.iocl.safetysystem.model.Alert;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.iocl.safetysystem.model.HealthData;
import com.iocl.safetysystem.repository.HealthRepository;

@RestController
@RequestMapping("/health")
public class HealthController {

    @Autowired
    private HealthRepository repository;

    @Autowired
    private AlertRepository alertRepository; 

    @PostMapping
public String addHealthData(
        @RequestBody HealthData data) {
            if (data.getHeartRate() > 120 ||
    data.getTemperature() > 39 ||
    data.getOxygenLevel() < 90) {

    data.setSafetyStatus("CRITICAL");

} else if (data.getHeartRate() > 100 ||
           data.getTemperature() > 38 ||
           data.getOxygenLevel() < 95) {

    data.setSafetyStatus("WARNING");

} else {

    data.setSafetyStatus("SAFE");
}

    repository.save(data);

    if (data.getHeartRate() > 120 ||
        data.getTemperature() > 39 ||
        data.getOxygenLevel() < 90) {

        Alert alert = new Alert();

        alert.setId(data.getId());

        alert.setType("Worker Health Emergency");

        alert.setLocation("Worker Zone");

        alert.setSeverity("HIGH");

        alertRepository.save(alert);

        return "DANGER DETECTED - Emergency Alert Created";
    }

    return "Health Data Added";
}
}