package com.janul.incident_system.controller;

import com.janul.incident_system.model.Incident;
import com.janul.incident_system.service.IncidentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incidents")
@CrossOrigin
public class IncidentController {

    private final IncidentService service;

    public IncidentController(IncidentService service) {
        this.service = service;
    }

    @PostMapping
    public Incident create(@RequestBody Incident incident) {
        return service.save(incident);
    }

    @GetMapping
    public List<Incident> getAll() {
        return service.getAll();
    }
}
