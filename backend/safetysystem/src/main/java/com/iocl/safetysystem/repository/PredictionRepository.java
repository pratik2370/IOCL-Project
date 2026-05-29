package com.iocl.safetysystem.repository;

import com.iocl.safetysystem.model.Prediction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PredictionRepository
        extends JpaRepository<Prediction, Long> {

    long countByServerRisk(String serverRisk);
}