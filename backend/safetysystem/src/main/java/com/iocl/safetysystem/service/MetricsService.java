package com.iocl.safetysystem.service;

import com.iocl.safetysystem.model.ServerMetrics;
import org.springframework.stereotype.Service;

import com.sun.management.OperatingSystemMXBean;

import java.io.File;
import java.lang.management.ManagementFactory;
import java.net.InetAddress;

@Service
public class MetricsService {

    public ServerMetrics getMetrics() {

        try {

            OperatingSystemMXBean osBean =
                    (OperatingSystemMXBean)
                            ManagementFactory.getOperatingSystemMXBean();

            double cpu = osBean.getCpuLoad();
            Thread.sleep(1000);
            cpu = osBean.getCpuLoad() * 100;

            long totalMemory =
                    osBean.getTotalMemorySize();

            long freeMemory =
                    osBean.getFreeMemorySize();

            double ram =
                    ((double)(totalMemory - freeMemory)
                            / totalMemory) * 100;

            File disk = new File("C:\\");

            double diskUsage =
                    ((double)(disk.getTotalSpace()
                            - disk.getFreeSpace())
                            / disk.getTotalSpace()) * 100;

            String health;

            if (diskUsage > 95) {
                health = "Critical";
            } else if (diskUsage > 85) {
                health = "Warning";
            } else {
                health = "Healthy";
            }

            String ip = "Unknown";

for (java.net.NetworkInterface ni :
     java.util.Collections.list(
         java.net.NetworkInterface.getNetworkInterfaces())) {

    for (InetAddress addr :
         java.util.Collections.list(
             ni.getInetAddresses())) {

        if (!addr.isLoopbackAddress()
                && addr instanceof java.net.Inet4Address) {

            String currentIp =
                    addr.getHostAddress();

            if (currentIp.startsWith("192.168.1.")) {
                ip = currentIp;
                break;
            }
        }
    }
}

return new ServerMetrics(
    "Refinery Main Server",
    ip,
    Math.round(cpu),
    Math.round(ram),
    Math.round(diskUsage),
    45,
    health,
    "RAID 5",
    health.equals("Critical")
            ? "Disk-2"
            : "None",

    35,      // temperature
    12000,   // powerOnHours
    2,       // reallocatedSectors
    0,       // pendingSectors
    0,       // offlineUncorrectable
    1,       // readErrorRate
    0,       // seekErrorRate
    0,       // spinRetryCount
    0        // udmaCrcErrors
);
        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
}