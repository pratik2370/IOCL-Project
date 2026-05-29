package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.PowerData;
import com.iocl.safetysystem.service.PowerService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/power")
@CrossOrigin("*")
public class PowerController {

    private final PowerService powerService;

    public PowerController(PowerService powerService) {
        this.powerService = powerService;
    }

    // GET power data
    @GetMapping
    public List<PowerData> getAllPowerData() {
        return powerService.getAllPowerData();
    }

    // POST power data
    @PostMapping
    public PowerData savePowerData(@RequestBody PowerData powerData) {
        return powerService.savePowerData(powerData);
    }
}