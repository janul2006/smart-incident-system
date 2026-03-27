package com.janul.incident_system.service;

import com.janul.incident_system.model.Incident;
import com.janul.incident_system.repository.IncidentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncidentService {

    private final IncidentRepository repo;

    public IncidentService(IncidentRepository repo) {
        this.repo = repo;
    }

    public Incident save(Incident incident) {
        return repo.save(incident);
    }

    public List<Incident> getAll() {
        return repo.findAll();
    }
}