package com.iocl.safetysystem.controller;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/power-status")
@CrossOrigin("*")
public class PowerStatusController {

    @GetMapping
    public Map<String, Object> getPowerStatus() {

        List<Map<String, Object>> data = new ArrayList<>();

        Map<String, Object> record1 = new HashMap<>();
        record1.put("time", "10:00");
        record1.put("voltage", 229);
        record1.put("current", 4.2);
        record1.put("upsLoad", 45);

        Map<String, Object> record2 = new HashMap<>();
        record2.put("time", "10:05");
        record2.put("voltage", 232);
        record2.put("current", 4.8);
        record2.put("upsLoad", 52);

        data.add(record1);
        data.add(record2);

        Map<String, Object> response = new HashMap<>();
        response.put("data", data);

        return response;
    }
}