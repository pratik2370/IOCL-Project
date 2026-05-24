package com.iocl.safetysystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.iocl.safetysystem.model.Alert;

public interface AlertRepository
        extends JpaRepository<Alert, Integer> {

}