import { useEffect, useState } from "react";
import { getPowerStatus } from "../Services/api";

function PowerMonitor() {
  const [powerData, setPowerData] = useState([]);

  useEffect(() => {
    loadPowerData();
  }, []);

  const loadPowerData = async () => {
    try {
      const response = await getPowerStatus();

      console.log("POWER API RESPONSE:", response);
      console.log("POWER DATA:", response.data);

      setPowerData(response.data);
    } catch (error) {
      console.error("Error loading power data:", error);
    }
  };

  return (
    <section className="mt-6">
      <h1 className="text-4xl font-bold">Power Monitor</h1>
      <p className="text-slate-400 mt-2">
        Voltage, current and UPS monitoring.
      </p>

      <div className="mt-6 space-y-4">
        {powerData.map((item, index) => (
          <div key={index} className="bg-slate-800 p-4 rounded-lg">
            <p>
              <strong>Time:</strong> {item.time}
            </p>
            <p>
              <strong>Voltage:</strong> {item.voltage} V
            </p>
            <p>
              <strong>Current:</strong> {item.current} A
            </p>
            <p>
              <strong>UPS Load:</strong> {item.upsLoad}%
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PowerMonitor;
