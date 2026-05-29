package com.iocl.safetysystem.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iocl.safetysystem.repository.AlertRepository;
import com.iocl.safetysystem.repository.EmployeeRepository;
import com.iocl.safetysystem.repository.HealthRepository;

@RestController
public class DashboardController {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private AlertRepository alertRepository;

    @Autowired
    private HealthRepository healthRepository;

    // Total Employees
    @GetMapping("/dashboard/totalEmployees")
    public long totalEmployees() {

        return employeeRepository.count();
    }

    // Total Alerts
    @GetMapping("/dashboard/totalAlerts")
    public long totalAlerts() {

        return alertRepository.count();
    }

    // Total Health Records
    @GetMapping("/dashboard/healthRecords")
    public long totalHealthRecords() {

        return healthRepository.count();
    }
}