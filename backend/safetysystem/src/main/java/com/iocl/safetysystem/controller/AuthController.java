package com.iocl.safetysystem.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.iocl.safetysystem.dto.LoginRequest;
import com.iocl.safetysystem.model.Employee;
import com.iocl.safetysystem.repository.EmployeeRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private EmployeeRepository employeeRepository;

    @PostMapping("/login")
public ResponseEntity<?> login(@RequestBody LoginRequest request) {

    System.out.println("Employee ID: " + request.getEmployeeId());
    System.out.println("Password: " + request.getPassword());

    Optional<Employee> employee =
            employeeRepository.findByEmployeeId(request.getEmployeeId());

    System.out.println("Employee Found: " + employee.isPresent());

    if (employee.isPresent()) {

        System.out.println("DB Password: " + employee.get().getPassword());

        if (employee.get().getPassword().equals(request.getPassword())) {
            return ResponseEntity.ok(employee.get());
        }
    }

    return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body("Invalid Credentials");
}
}