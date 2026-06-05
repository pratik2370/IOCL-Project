import { useEffect, useState } from "react";
import { getLanDevices } from "../services/api";

function LanDevices() {
  
  const [devices, setDevices] = useState(() => {
    const saved = localStorage.getItem("lanDevices");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);


  const loadDevices = async () => {
    try {
      setLoading(true);

      const data = await getLanDevices();

      console.log("LAN DEVICES:", data);

      setDevices(data);
      localStorage.setItem("lanDevices", JSON.stringify(data));
    } catch (error) {
      console.error("Error scanning devices:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-4xl font-bold">LAN Devices</h1>
          <p className="text-slate-400 mt-1">
            Discover devices connected to the refinery network.
          </p>
        </div>

        <button
          onClick={loadDevices}
          disabled={loading}
          className="bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl font-semibold text-black"
        >
          {loading ? "Scanning..." : "Scan Devices"}
        </button>
      </div>

      {devices.length === 0 && !loading && (
        <div className="text-center text-slate-400 mt-10">
          No devices found.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {devices.map((device) => (
          <div
            key={device.ip}
            className="bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-lg"
          >
            <h2 className="text-xl font-semibold text-cyan-400">
              {device.hostname}
            </h2>

            <p className="text-slate-300 mt-2">
              Device Type: {device.deviceType}
            </p>

            <p className="text-slate-300">IP Address: {device.ip}</p>

            <p
              className={`mt-2 font-semibold ${
                device.status.includes("Active")
                  ? "text-green-400"
                  : "text-yellow-400"
              }`}
            >
              {device.status}
            </p>

            <div className="mt-4">
              <p className="font-medium mb-2">Open Ports:</p>

              {device.openPorts.length > 0 ? (
                <div className="flex gap-2 flex-wrap">
                  {device.openPorts.map((port) => (
                    <span
                      key={port}
                      className="bg-green-500/20 text-green-400 px-2 py-1 rounded-lg text-sm"
                    >
                      {port}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-slate-500">No Open Ports</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LanDevices;
