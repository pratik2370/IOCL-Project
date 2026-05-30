package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.dto.PredictionResponse;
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
public PredictionResponse getPrediction() {

    return new PredictionResponse(
            "Medium",
            "High",
            87,
            91,
            "Isolation Forest + Rule Engine",
            "Reduce non-critical service load and verify UPS input voltage immediately.",
            List.of(
                    "CPU usage increased continuously",
                    "RAM crossed 85%",
                    "Voltage crossed 250V threshold"
            )
    );
}

    // SAVE ML prediction
    @PostMapping
    public Prediction savePrediction(
            @RequestBody Prediction prediction) {

        return predictionService
                .savePrediction(prediction);
    }
}