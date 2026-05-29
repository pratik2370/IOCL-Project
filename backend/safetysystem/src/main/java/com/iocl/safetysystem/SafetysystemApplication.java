package com.iocl.safetysystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SafetysystemApplication {

    public static void main(String[] args) {

        SpringApplication.run(
                SafetysystemApplication.class,
                args
        );
    }
}