import { useEffect, useState } from "react";
import { getServerHealth } from "../Services/api";

function ServerHealth() {
  const [healthData, setHealthData] = useState([]);

  useEffect(() => {
    loadHealthData();
  }, []);

  const loadHealthData = async () => {
    try {
      const response = await getServerHealth();

      console.log("HEALTH DATA:", response);

      setHealthData(response);
    } catch (error) {
      console.error("Error loading health data:", error);
    }
  };

  return (
    <section className="mt-6">
      <h1 className="text-4xl font-bold">Server Health</h1>

      <p className="text-slate-400 mt-2">Live CPU, RAM and Disk Monitoring</p>

      <div className="mt-6 space-y-4">
        {healthData.map((server, index) => (
          <div
            key={index}
            className="bg-slate-800 p-4 rounded-lg border border-slate-700"
          >
            <h2 className="text-xl font-bold text-cyan-400">
              {server.serverName}
            </h2>

            <p>IP: {server.ip}</p>

            <p>CPU: {server.cpu}%</p>

            <p>RAM: {server.ram}%</p>

            <p>Disk Usage: {server.diskUsage}%</p>

            <p>
              Disk Health:
              <span className="text-green-400 ml-2">{server.diskHealth}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServerHealth;
