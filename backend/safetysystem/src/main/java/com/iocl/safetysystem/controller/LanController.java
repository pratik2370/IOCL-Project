package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.DeviceInfo;
import com.iocl.safetysystem.service.LanScannerService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lan")
@CrossOrigin("*")
public class LanController {

    private final LanScannerService lanScannerService;

    public LanController(LanScannerService lanScannerService) {
        this.lanScannerService = lanScannerService;
    }

    @GetMapping("/scan")
    public List<DeviceInfo> scanNetwork() {
        return lanScannerService.scanNetwork();
    }
}