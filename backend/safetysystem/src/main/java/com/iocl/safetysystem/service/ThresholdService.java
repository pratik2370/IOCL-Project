package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.ThresholdConfig;
import com.iocl.safetysystem.repository.ThresholdRepository;
import org.springframework.stereotype.Service;

@Service
public class ThresholdService {

    private final ThresholdRepository thresholdRepository;

    public ThresholdService(
            ThresholdRepository thresholdRepository) {

        this.thresholdRepository = thresholdRepository;
    }

    // SAVE thresholds
    public ThresholdConfig saveThresholds(
            ThresholdConfig config) {

        return thresholdRepository.save(config);
    }

    // GET latest thresholds
    public ThresholdConfig getThresholds() {

        return thresholdRepository.findAll()
                .stream()
                .findFirst()
                .orElse(null);
    }
}