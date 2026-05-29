package com.iocl.safetysystem.repository;

import com.iocl.safetysystem.model.Alert;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AlertRepository
        extends JpaRepository<Alert, Long> {

    long countBySeverity(String severity);

    List<Alert> findBySeverity(String severity);

    List<Alert> findByResolved(boolean resolved);

    List<Alert> findTop5ByOrderByTimestampDesc();
}