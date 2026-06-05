package com.iocl.safetysystem.service;

import org.springframework.stereotype.Service;
import com.iocl.safetysystem.model.DeviceInfo;

import java.net.*;
import java.util.*;

@Service
public class LanScannerService {

    public List<DeviceInfo> scanNetwork() {

        List<DeviceInfo> devices = new ArrayList<>();

        try {

            String localIp = getWifiIp();

            if (localIp == null) {
                System.out.println("No valid LAN IP found.");
                return devices;
            }

            System.out.println("Using Local IP: " + localIp);

            String subnet =
                    localIp.substring(0, localIp.lastIndexOf(".") + 1);

            System.out.println("Scanning subnet: " + subnet);

            for (int i = 1; i <= 50; i++) {

                String host = subnet + i;

                try {

                    InetAddress address =
                            InetAddress.getByName(host);

                    boolean reachable =
                            address.isReachable(100);

                    if (reachable) {

                        String hostname =
                                address.getCanonicalHostName();

                        List<Integer> openPorts =
                                getOpenPorts(host);

                        boolean agentRunning =
                                isAgentRunning(host);

                        String deviceType;

                        if (host.endsWith(".1")) {
                            deviceType = "Router";
                        }
                        else if (hostname.toUpperCase().contains("LAPTOP")) {
                            deviceType = "Laptop";
                        }
                        else if (hostname.toUpperCase().contains("SERVER")) {
                            deviceType = "Server";
                        }
                        else if (openPorts.contains(445)) {
                            deviceType = "Windows PC";
                        }
                        else if (openPorts.contains(80) || openPorts.contains(443)) {
                            deviceType = "Web Device";
                        }
                        else {
                            deviceType = "Mobile Device";
                        }

                        String status =
                                agentRunning
                                        ? "Monitoring Agent Active"
                                        : "Online";

                        devices.add(
                                new DeviceInfo(
                                        host,
                                        hostname,
                                        openPorts,
                                        status,
                                        deviceType
                                )
                        );

                        System.out.println(
                                "Found: " + host +
                                        " Hostname: " + hostname +
                                        " Ports: " + openPorts +
                                        " Type: " + deviceType
                        );
                    }

                } catch (Exception ignored) {
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return devices;
    }

    private String getWifiIp() {

        try {

            Enumeration<NetworkInterface> interfaces =
                    NetworkInterface.getNetworkInterfaces();

            while (interfaces.hasMoreElements()) {

                NetworkInterface ni =
                        interfaces.nextElement();

                String name = ni.getDisplayName().toLowerCase();

                if (!ni.isUp()
                        || ni.isLoopback()
                        || name.contains("virtual")
                        || name.contains("vmware")
                        || name.contains("virtualbox")) {
                    continue;
                }

                for (InterfaceAddress ia : ni.getInterfaceAddresses()) {

                    InetAddress address = ia.getAddress();

                    if (address instanceof Inet4Address) {

                        String ip = address.getHostAddress();

                        if (ip.startsWith("192.168.")
                                || ip.startsWith("10.")
                                || ip.startsWith("172.")) {

                            return ip;
                        }
                    }
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }

    private List<Integer> getOpenPorts(String host) {

        int[] ports = {80, 443, 22, 445, 3389};

        List<Integer> openPorts = new ArrayList<>();

        for (int port : ports) {

            try {

                Socket socket = new Socket();

                socket.connect(
                        new InetSocketAddress(host, port),
                        50
                );

                openPorts.add(port);

                socket.close();

            } catch (Exception ignored) {
            }
        }

        return openPorts;
    }

    private boolean isAgentRunning(String host) {

        try {

            Socket socket = new Socket();

            socket.connect(
                    new InetSocketAddress(host, 8000),
                    50
            );

            socket.close();

            return true;

        } catch (Exception e) {

            return false;
        }
    }
}