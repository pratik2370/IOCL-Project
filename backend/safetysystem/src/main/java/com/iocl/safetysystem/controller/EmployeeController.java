package com.iocl.safetysystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.iocl.safetysystem.model.Employee;
import com.iocl.safetysystem.repository.EmployeeRepository;

@RestController
@RequestMapping("/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository repository;

    // Add Employee
    @PostMapping
    public String addEmployee(
            @RequestBody Employee employee) {

        repository.save(employee);

        return "Employee Added Successfully";
    }

    // Get All Employees
    @GetMapping
    public List<Employee> getAllEmployees() {

        return repository.findAll();
    }

    // Get Employee By ID
    @GetMapping("/{id}")
    public Employee getEmployee(
            @PathVariable int id) {

        return repository.findById(id).orElse(null);
    }

    // Delete Employee
    @DeleteMapping("/{id}")
    public String deleteEmployee(
            @PathVariable int id) {

        repository.deleteById(id);

        return "Employee Deleted Successfully";
    }
}