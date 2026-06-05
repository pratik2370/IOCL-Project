package com.iocl.safetysystem.model;

import java.util.List;

public class DeviceInfo {

    private String ip;
    private String hostname;
    private List<Integer> openPorts;
    private String status;
    private String deviceType;

    public DeviceInfo(
            String ip,
            String hostname,
            List<Integer> openPorts,
            String status,
            String deviceType
    ) {
        this.ip = ip;
        this.hostname = hostname;
        this.openPorts = openPorts;
        this.status = status;
        this.deviceType = deviceType;
    }

    public String getIp() {
        return ip;
    }

    public String getHostname() {
        return hostname;
    }

    public List<Integer> getOpenPorts() {
        return openPorts;
    }

    public String getStatus() {
        return status;
    }

    public String getDeviceType() {
        return deviceType;
    }
}