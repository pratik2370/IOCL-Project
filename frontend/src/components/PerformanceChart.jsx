import { useEffect, useState } from "react";
import axios from "axios";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function PerformanceChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadMetrics = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8000/api/servers/all",
        );

        const servers = response.data;

        if (!servers || servers.length === 0) return;

        const avgCpu =
          servers.reduce((sum, s) => sum + s.cpu, 0) / servers.length;

        const avgRam =
          servers.reduce((sum, s) => sum + s.ram, 0) / servers.length;

        const avgDisk =
          servers.reduce((sum, s) => sum + s.diskUsage, 0) / servers.length;

        const currentTime = new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });

        setData((prev) => [
          ...prev.slice(-9),
          {
            time: currentTime,
            cpu: Math.round(avgCpu),
            ram: Math.round(avgRam),
            disk: Math.round(avgDisk),
          },
        ]);
      } catch (error) {
        console.error("Error loading performance metrics:", error);
      }
    };

    loadMetrics();

    const interval = setInterval(loadMetrics, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900 rounded-2xl p-3 min-h-35">
      <h2 className="text-xl font-bold mb-4">Server Performance</h2>

      <ResponsiveContainer width="100%" height={275}>
        <LineChart data={data}>
          <CartesianGrid stroke="#334155" />

          <XAxis dataKey="time" />

          <YAxis domain={[0, 100]} />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="cpu"
            name="CPU %"
            stroke="#06b6d4"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="ram"
            name="RAM %"
            stroke="#22c55e"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="disk"
            name="Disk %"
            stroke="#facc15"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PerformanceChart;
