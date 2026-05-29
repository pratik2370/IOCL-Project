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

    // GET predictions
    public List<Prediction> getAllPredictions() {
        return predictionRepository.findAll();
    }

    // SAVE prediction
    public Prediction savePrediction(Prediction prediction) {
        return predictionRepository.save(prediction);
    }
}