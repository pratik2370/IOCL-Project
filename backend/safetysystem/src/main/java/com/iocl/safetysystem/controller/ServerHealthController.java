package com.iocl.safetysystem.controller;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/server-health")
@CrossOrigin("*")
public class ServerHealthController {

    @GetMapping
    public Map<String, Object> getServerHealth() {

        List<Map<String, Object>> data = new ArrayList<>();

        Map<String, Object> record1 = new HashMap<>();
        record1.put("time", "10:00");
        record1.put("cpu", 42);
        record1.put("ram", 48);
        record1.put("net", 35);
        record1.put("disk", 55);

        Map<String, Object> record2 = new HashMap<>();
        record2.put("time", "10:05");
        record2.put("cpu", 55);
        record2.put("ram", 58);
        record2.put("net", 46);
        record2.put("disk", 60);

        data.add(record1);
        data.add(record2);

        Map<String, Object> response = new HashMap<>();
        response.put("data", data);

        return response;
    }
}