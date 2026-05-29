package com.iocl.safetysystem.repository;

import com.iocl.safetysystem.model.ThresholdConfig;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ThresholdRepository
        extends JpaRepository<ThresholdConfig, Long> {

}