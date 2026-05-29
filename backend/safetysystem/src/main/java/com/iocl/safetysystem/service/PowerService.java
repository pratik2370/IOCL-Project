package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.PowerData;
import com.iocl.safetysystem.repository.PowerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PowerService {

    private final PowerRepository powerRepository;

    public PowerService(PowerRepository powerRepository) {
        this.powerRepository = powerRepository;
    }

    // GET all power data
    public List<PowerData> getAllPowerData() {
        return powerRepository.findAll();
    }

    // SAVE power data
    public PowerData savePowerData(PowerData powerData) {
        return powerRepository.save(powerData);
    }
}