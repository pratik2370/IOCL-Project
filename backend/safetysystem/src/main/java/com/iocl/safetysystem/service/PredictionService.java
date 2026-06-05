package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.Prediction;
import com.iocl.safetysystem.repository.PredictionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PredictionService {

    private final PredictionRepository predictionRepository;

    public PredictionService(PredictionRepository predictionRepository) {
        this.predictionRepository = predictionRepository;
    }

    // Existing methods
    public List<Prediction> getAllPredictions() {
        return predictionRepository.findAll();
    }

    public Prediction savePrediction(Prediction prediction) {
        return predictionRepository.save(prediction);
    }

    // AI Prediction Logic
    public String predictOverload(
            double cpu,
            double ram,
            double diskUsage
    ) {

        if (cpu > 90 && ram > 85) {
            return "Critical";
        }

        if (cpu > 80 || ram > 80 || diskUsage > 95) {
            return "High";
        }

        if (cpu > 60 || ram > 60 || diskUsage > 85) {
            return "Medium";
        }

        return "Low";
    }

    public int getConfidence(
            double cpu,
            double ram,
            double diskUsage
    ) {

        double score =
                (cpu * 0.4) +
                (ram * 0.3) +
                (diskUsage * 0.3);

        return (int) Math.min(score, 99);
    }
}