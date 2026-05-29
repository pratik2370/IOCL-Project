package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.Prediction;
import com.iocl.safetysystem.service.PredictionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prediction")
@CrossOrigin("*")
public class PredictionController {

    private final PredictionService predictionService;

    public PredictionController(
            PredictionService predictionService) {

        this.predictionService = predictionService;
    }

    // GET predictions
    @GetMapping
    public List<Prediction> getAllPredictions() {

        return predictionService.getAllPredictions();
    }

    // SAVE ML prediction
    @PostMapping
    public Prediction savePrediction(
            @RequestBody Prediction prediction) {

        return predictionService
                .savePrediction(prediction);
    }
}