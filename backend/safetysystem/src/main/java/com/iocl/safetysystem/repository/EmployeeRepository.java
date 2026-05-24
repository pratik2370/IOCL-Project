package com.iocl.safetysystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.iocl.safetysystem.model.Employee;

public interface EmployeeRepository
        extends JpaRepository<Employee, Integer> {

}