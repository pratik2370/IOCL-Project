import { useEffect, useState } from "react";
import { getAlerts } from "../Services/api";

function Alerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      const data = await getAlerts();
      setAlerts(data);
    } catch (error) {
      console.error("Alerts Error:", error);
    }
  };

  return (
    <section className="mt-6">
      <h1 className="text-4xl font-bold">Alerts</h1>

      <div className="mt-6 space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-slate-800 p-5 rounded-xl border border-slate-700"
          >
            <div className="flex justify-between">
              <h2 className="font-bold text-lg">{alert.alertType}</h2>

              <span className="text-red-400">{alert.severity}</span>
            </div>

            <p className="mt-2 text-slate-300">{alert.message}</p>

            <p className="mt-2 text-sm text-slate-500">{alert.location}</p>

            <p className="text-xs text-slate-600 mt-1">{alert.timestamp}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Alerts;
