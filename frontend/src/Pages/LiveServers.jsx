import { useState, useEffect } from "react";
import Progress from "../components/Progress";
import { getLiveServers } from "../Services/api";
import ServerDetailsModal from "../components/ServerDetailsModal";

function LiveServers() {
  const [serverFilter, setServerFilter] = useState("All Servers");

  const [liveServers, setLiveServers] = useState([]);

  const [selectedServer, setSelectedServer] = useState(null);

  const [diskFailureServer, setDiskFailureServer] = useState(null);

  useEffect(() => {
    loadServers();

    const interval = setInterval(() => {
      loadServers();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const faultyServer = liveServers.find(
      (server) => server.hddStatus === "Failure Risk",
    );

    if (faultyServer) {
      setDiskFailureServer(faultyServer);
    }
  }, [liveServers]);
  const loadServers = async () => {
    try {
      const data = await getLiveServers();

      console.log("LIVE SERVERS:", data);

      const normalizedData = data.map((server) => ({
        ...server,

      }));

      setLiveServers(normalizedData);
      console.log("NORMALIZED DATA:", normalizedData);
    } catch (error) {
      console.error("Live Server Error:", error);
    }
  };

  const sortedServers = [...liveServers].sort((a, b) => {
    if (a.hddStatus === "Failure Risk" && b.hddStatus !== "Failure Risk")
      return -1;

    if (a.hddStatus !== "Failure Risk" && b.hddStatus === "Failure Risk")
      return 1;

    return 0;
  });

  const totalServers = liveServers.length;
  const stableServers = liveServers.filter(
    (s) => s.hddStatus === "Healthy"
  ).length;

  const riskServers = liveServers.filter(
    (s) => s.hddStatus === "Failure Risk"
  ).length;

  const criticalServers = riskServers;

  console.log("LIVE SERVERS =", liveServers);
  

  const filteredServers = sortedServers.filter((server) => {
    if (serverFilter === "All Servers") return true;

    if (serverFilter === "At Risk")
      return server.hddStatus === "Failure Risk";

    if (serverFilter === "Critical")
      return server.hddStatus === "Failure Risk";

    if (serverFilter === "Stable")
      return server.hddStatus === "Healthy";

    return true;
  });
  console.log("FILTERED SERVERS =", filteredServers);

  return (
    <section className="mt-6">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Live Servers</h1>
          <p className="text-slate-400 mt-2">
            Real-time connected server monitoring with IP address, health
            status, and ML-based overload prediction.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4">
          <label className="block text-sm text-slate-400 mb-2">
            Filter Servers
          </label>

          <select
            value={serverFilter}
            onChange={(e) => setServerFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
          >
            <option>All Servers</option>
            <option>At Risk</option>
            <option>Critical</option>
            <option>Stable</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mt-6">
        <InfoBox title="Total Servers" value={totalServers} />
        <InfoBox title="Stable Servers" value={stableServers} />
        <InfoBox title="At Risk Servers" value={riskServers} />
        <InfoBox title="Critical Servers" value={criticalServers} />
      </div>

      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4 mt-6">
        <p className="text-sm text-cyan-400">
          ML Priority Logic: Servers predicted as risky by the backend ML model
          automatically turn red and move to the top of this page.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        {filteredServers.map((server) => (
          <ServerHealthCard
            key={server.ip}
            server={server}
            setSelectedServer={setSelectedServer}
          />
        ))}
      </div>

      {filteredServers.length === 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mt-6 text-center">
          <h2 className="text-xl font-semibold">No servers found</h2>
          <p className="text-slate-400 mt-2">
            No server matches the selected filter.
          </p>
        </div>
      )}

      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4 mt-6">
        <p className="text-sm text-cyan-400">
          Backend API Integration Point:{" "}
          <span className="font-semibold">GET /api/live-servers</span>
        </p>
      </div>
      <ServerDetailsModal
        server={selectedServer}
        onClose={() => setSelectedServer(null)}
      />
    </section>
  );
}

function ServerHealthCard({ server, setSelectedServer }) {

  return (
    <div
      className={`rounded-2xl p-3 min-h-35 border shadow-lg transition ${
        server.hddStatus === "Failure Risk"
          ? "bg-red-500/10 border-red-500/40"
          : "bg-slate-900 border-slate-800"
      }`}
    >
      <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-5">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`w-4 h-4 rounded-full ${
                server.hddStatus === "Failure Risk" ? "bg-red-500 animate-pulse": "bg-green-400"
              }`}
            ></div>

            <h2 className="text-xl font-semibold">{server.serverName}</h2>

            {server.hddStatus === "Failure Risk" && (
              <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                ALERT
              </span>
            )}

            <span
              className={`text-xs px-3 py-1 rounded-full border ${
              server.hddStatus === "Failure Risk"
                ? "bg-red-500/10 text-red-400 border-red-500/30"
                : "bg-green-500/10 text-green-400 border-green-500/30"
              }`}
            >
              {server.hddStatus}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 mt-3">
            <span className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded-lg text-sm">
              IP Address: {server.ip}
            </span>

            <span className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded-lg text-sm">
              Last Updated: {server.lastUpdated || "Live"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
          <MiniMetric
            label="CPU"
            value={`${server.cpu}%`}
            status={server.cpu >= 85 ? "High" : "Normal"}
            danger={server.cpu >= 85}
          />

          <MiniMetric
            label="RAM"
            value={`${server.ram}%`}
            status={server.ram >= 85 ? "High" : "Normal"}
            danger={server.ram >= 85}
          />

          <MiniMetric
            label="Disk Usage"
            value={`${server.diskUsage}%`}
            status={server.diskUsage >= 80 ? "High" : "Normal"}
            danger={server.diskUsage >= 80}
          />

          <MiniMetric
            label="HDD Health"
            value={server.hddStatus}
            status={server.hddStatus}
            danger={server.hddStatus !== "Healthy"}
          />

          <MiniMetric
            label="Temperature"
            value={`${server.temperature}°C`}
            status="Info"
            danger={false}
          />

          <MiniMetric
            label="Pending Sectors"
            value={server.pendingSectors}
            status="Info"
            danger={false}
          />

          <MiniMetric
            label="Reallocated"
            value={server.reallocatedSectors}
            status="Info"
            danger={false}
          />

          <MiniMetric
            label="Power Hours"
            value={server.powerOnHours}
            status="Info"
            danger={false}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
        <Progress
          label="CPU"
          value={server.cpu}
          color={server.cpu >= 85 ? "bg-red-500" : "bg-cyan-400"}
        />

        <Progress
          label="RAM"
          value={server.ram}
          color={server.ram >= 85 ? "bg-red-500" : "bg-yellow-400"}
        />

        <Progress
          label="DISK"
          value={server.diskUsage}
          color={server.diskUsage >= 80 ? "bg-red-500" : "bg-green-400"}
        />
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-5 pt-4 border-t border-slate-700">
        <div>
          <p className="text-sm text-slate-400">Current Status</p>
          <h3
            className={`font-semibold ${
              server.hddStatus === "Failure Risk"? "text-red-400": "text-green-400"
            }`}
          >
            {server.hddStatus}
          </h3>
        </div>

        <div>
          <p className="text-sm text-slate-400">Server IP</p>
          <h3 className="font-semibold text-cyan-400">{server.ip}</h3>
        </div>

        <button
          onClick={() => setSelectedServer(server)}
          className={`px-5 py-3 rounded-xl font-semibold ${
            server.hddStatus === "Failure Risk"
              ? "bg-red-600 hover:bg-red-700 text-white"
              : "bg-slate-800 hover:bg-slate-700 text-slate-300"
          }`}
        >
          View Server Details
        </button>
      </div>
    </div>
  );
}

function MiniMetric({ label, value, status, danger }) {
  return (
    <div
      className={`rounded-xl p-4 border ${
        danger
          ? "bg-red-500/10 border-red-500/30"
          : "bg-slate-800 border-slate-700"
      }`}
    >
      <p className="text-xs text-slate-400">{label}</p>

      <h3
        className={`text-xl font-bold mt-1 ${
          danger ? "text-red-400" : "text-cyan-400"
        }`}
      >
        {value}
      </h3>

      <p className="text-xs text-slate-500 mt-1">{status}</p>
    </div>
  );
}

function InfoBox({ title, value }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-3 min-h-35 border border-slate-800">
      <p className="text-sm text-slate-400">{title}</p>
      <h3 className="text-lg font-semibold mt-2 text-cyan-400">{value}</h3>
    </div>
  );
}

export default LiveServers;
