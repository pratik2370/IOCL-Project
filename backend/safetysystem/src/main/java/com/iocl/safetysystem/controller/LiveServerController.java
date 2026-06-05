package com.iocl.safetysystem.controller;

import com.iocl.safetysystem.model.LiveServer;
import com.iocl.safetysystem.service.LiveServerService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/live-servers")
@CrossOrigin("*")
public class LiveServerController {

    private final LiveServerService liveServerService;

    public LiveServerController(
            LiveServerService liveServerService
    ) {
        this.liveServerService = liveServerService;
    }

    @GetMapping
    public List<LiveServer> getServers() {

        return liveServerService.getServers();
    }
}