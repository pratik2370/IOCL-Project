package com.iocl.safetysystem.repository;

import com.iocl.safetysystem.model.PowerData;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PowerRepository
        extends JpaRepository<PowerData, Long> {

}