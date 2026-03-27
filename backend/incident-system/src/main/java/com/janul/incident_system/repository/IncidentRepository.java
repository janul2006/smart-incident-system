package com.janul.incident_system.repository;
import com.janul.incident_system.model.Incident;

import org.springframework.data.jpa.repository.JpaRepository;

public interface IncidentRepository extends JpaRepository<Incident, Long> {
}
