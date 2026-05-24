package com.iocl.safetysystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.iocl.safetysystem.model.HealthData;

public interface HealthRepository
        extends JpaRepository<HealthData, Integer> {

}