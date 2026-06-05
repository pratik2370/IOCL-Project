package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.dto.PredictionResponse;
import com.iocl.safetysystem.model.Prediction;
import com.iocl.safetysystem.service.MLService;
import com.iocl.safetysystem.service.PredictionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/prediction")
@CrossOrigin("*")
public class PredictionController {

    private final PredictionService predictionService;
    private final MLService mlService;

    public PredictionController(
            PredictionService predictionService,
            MLService mlService) {

        this.predictionService = predictionService;
        this.mlService = mlService;
    }

    @GetMapping
public Object getPrediction() {

    return mlService.getServerRiskPrediction();

}

    @PostMapping
    public Prediction savePrediction(
            @RequestBody Prediction prediction) {

        return predictionService.savePrediction(prediction);
    }
}