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
      setHealthData(response.data);
    } catch (error) {
      console.error("Error loading health data:", error);
    }
  };

  return (
    <section className="mt-6">
      <h1 className="text-4xl font-bold">Server Health</h1>
      <p className="text-slate-400 mt-2">
        CPU, RAM, disk and network monitoring.
      </p>

      <div className="mt-6 space-y-4">
        {healthData.map((item, index) => (
          <div key={index} className="bg-slate-800 p-4 rounded-lg">
            <p>
              <strong>Time:</strong> {item.time}
            </p>
            <p>
              <strong>CPU:</strong> {item.cpu}%
            </p>
            <p>
              <strong>RAM:</strong> {item.ram}%
            </p>
            <p>
              <strong>Network:</strong> {item.net}%
            </p>
            <p>
              <strong>Disk:</strong> {item.disk}%
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServerHealth;
