package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.ThresholdConfig;
import com.iocl.safetysystem.service.ThresholdService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
@CrossOrigin("*")
public class ThresholdController {

    private final ThresholdService thresholdService;

    public ThresholdController(
            ThresholdService thresholdService) {

        this.thresholdService = thresholdService;
    }

    // SAVE thresholds
    @PostMapping("/thresholds")
    public ThresholdConfig saveThresholds(
            @RequestBody ThresholdConfig config) {

        return thresholdService.saveThresholds(config);
    }

    // GET thresholds
    @GetMapping("/thresholds")
    public ThresholdConfig getThresholds() {

        return thresholdService.getThresholds();
    }
}