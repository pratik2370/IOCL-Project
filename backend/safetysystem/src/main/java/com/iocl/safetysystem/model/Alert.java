package com.iocl.safetysystem.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Alert {

    @Id
    private int id;

    private String type;

    private String location;

    private String severity;

    public Alert() {
    }

    public Alert(int id,
                 String type,
                 String location,
                 String severity) {

        this.id = id;
        this.type = type;
        this.location = location;
        this.severity = severity;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }
}