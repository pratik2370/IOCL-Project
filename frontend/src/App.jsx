import PerformanceChart from "./components/PerformanceChart";
import LiveServers from "./Pages/LiveServers";
import { useState, useEffect } from "react";
import { getServerHealth, getPowerStatus } from "./Services/api";
import Alerts from "./Pages/Alerts";
import GaugeCard from "./components/GaugeCard.jsx";
import HardDiskHealthCard from "./components/HardDiskHealthCard";
import NetworkInfoCard from "./components/NetworkInfoCard";
import AlertHistoryTable from "./components/AlertHistoryTable";
import ServerDetailsModal from "./components/ServerDetailsModal";
import Reports from "./Pages/Reports";
import LanDevices from "./Pages/LanDevices";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedServer, setSelectedServer] = useState("All");
  const [notification, setNotification] = useState(null);
  const [selectedServerDetails, setSelectedServerDetails] = useState(null);
  const [lastUpdated, setLastUpdated] = useState("");

  const menuItems = [
    "Dashboard",
    "Live Servers",
    "LAN Devices",
    "ML Prediction",
    "Alerts",
    "Reports",
    "Settings",
  ];

  const menuIcons = {
    Dashboard: "📊",
    "Live Servers": "🖥️",
    "LAN Devices": "🌐",
    "ML Prediction": "🤖",
    Alerts: "🚨",
    Reports: "📄",
    Settings: "⚙️",
  };

  const [serverData, setServerData] = useState([]);

  const alerts = [];

  serverData.forEach((server) => {
    if (server.cpu > 90) {
      alerts.push({
        type: "Critical",
        message: `${server.id} CPU crossed 90%`,
        time: new Date().toLocaleTimeString(),
      });
    }

    if (server.ram > 85) {
      alerts.push({
        type: "Warning",
        message: `${server.id} RAM crossed 85%`,
        time: new Date().toLocaleTimeString(),
      });
    }

    if (server.disk > 95) {
      alerts.push({
        type: "Critical",
        message: `${server.id} Disk Usage crossed 95%`,
        time: new Date().toLocaleTimeString(),
      });
    }
  });

  useEffect(() => {
    console.log("USE EFFECT RUNNING");

    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    console.log("LOAD DATA CALLED");

    try {
      const serverResponse = await getServerHealth();

      console.log("SERVER RESPONSE:", serverResponse);

      setServerData(serverResponse);

      setLastUpdated(new Date().toLocaleTimeString());

      const criticalServer = serverResponse.find(
        (server) => server.cpu > 90 || server.ram > 85,
      );

      if (criticalServer) {
        setNotification({
          title: "Critical Alert",
          message: `${criticalServer.serverName} overloaded`,
        });

        setTimeout(() => {
          setNotification(null);
        }, 5000);
      }
    } catch (error) {
      console.error("API ERROR:", error);
    }

    console.log(selectedServerDetails);
  };

  return (
    <>
      {notification && (
        <div className="fixed top-5 right-5 z-50 bg-red-500 text-white p-4 rounded-xl shadow-xl animate-bounce">
          <h3 className="font-bold">{notification.title}</h3>
          <p>{notification.message}</p>
        </div>
      )}
      <div className="min-h-screen bg-slate-950 text-white flex">
        <aside
          className={`hidden lg:flex
  ${sidebarOpen ? "w-\[280px\]" : "w-24"}
  bg-slate-900 border-r border-slate-800 p-5 flex-col
  transition-all duration-300`}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="mb-5 text-white text-2xl"
          >
            ☰
          </button>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-cyan-400 rounded-2xl flex items-center justify-center text-slate-950 text-2xl font-bold">
              R
            </div>

            {sidebarOpen && (
              <div>
                <h2 className="text-xl font-bold">RefineryShield</h2>
                <p className="text-xs text-slate-400">AI Safety Monitor</p>
              </div>
            )}
          </div>

          <nav className="space-y-3">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => setActivePage(item)}
                className={`w-full flex items-center gap-3
px-4 py-3 rounded-xl transition-all duration-300 ${
                  activePage === item
                    ? "bg-cyan-400 text-slate-950 font-semibold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <>
                  <span className="text-xl">{menuIcons[item]}</span>

                  {sidebarOpen && <span>{item}</span>}
                </>
              </button>
            ))}
          </nav>

          <div className="mt-auto bg-slate-800 rounded-2xl p-4 border border-slate-700">
            <p className="text-sm text-slate-400">System Mode</p>
            <h3 className="text-lg font-semibold text-green-400">
              Offline Local
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Running inside secure refinery LAN
            </p>
          </div>
        </aside>

        <main className="flex-1 p-6 overflow-y-auto">
          {activePage === "Dashboard" && (
            <DashboardPage
              serverData={serverData}
              alerts={alerts}
              selectedServer={selectedServer}
              setSelectedServer={setSelectedServer}
              lastUpdated={lastUpdated}
              setSelectedServerDetails={setSelectedServerDetails}
              setNotification={setNotification}
            />
          )}

          {activePage === "Live Servers" && <LiveServers />}

          {activePage === "LAN Devices" && <LanDevices />}

          {activePage === "ML Prediction" && <MLPredictionPage />}

          {activePage === "Alerts" && <Alerts />}

          {activePage === "Reports" && <Reports />}

          {activePage === "Settings" && <SettingsPage />}
        </main>
        <ServerDetailsModal
          server={selectedServerDetails}
          onClose={() => setSelectedServerDetails(null)}
        />
      </div>
    </>
  );
}

function DashboardPage({
  serverData,
  alerts,
  selectedServer,
  setSelectedServer,
  lastUpdated,
  setSelectedServerDetails,
  setNotification,
}) {
  const [showDiskAlert, setShowDiskAlert] = useState(true);
  console.log("Dashboard serverData:", serverData);

  const latestServer =
    serverData && serverData.length > 0
      ? serverData[0]
      : {
          cpu: 0,
          ram: 0,
          diskUsage: 0,
        };

  console.log("LATEST SERVER:", latestServer);
  console.log("SERVER DATA =", serverData);

  const servers =
    serverData?.map((server) => ({
      id: server.serverName,
      ip: server.ip,
      cpu: server.cpu,
      ram: server.ram,
      disk: server.diskUsage,
      diskHealth: server.diskHealth,

      status:
        server.cpu > 85 || server.ram > 85 || server.diskUsage > 95
          ? "Critical"
          : server.cpu > 70 || server.ram > 70
            ? "Warning"
            : "Healthy",
    })) || [];

  console.log("SERVERS =", servers);

  const faultyServers = servers.filter(
    (server) => server.status === "Critical" || server.status === "Warning",
  );

  const diskFailureServer = servers.find(
    (server) => server.diskHealth === "Critical" || server.disk > 95,
  );

  return (
    <>
      {showDiskAlert && diskFailureServer && (
        <div className="fixed top-5 right-5 z-50 w-87.5 bg-slate-900 border border-red-500 rounded-2xl p-4 shadow-xl">
          <h2 className="text-red-400 text-lg font-bold">
            ⚠ Hard Disk Failure
          </h2>

          <p>{diskFailureServer?.id}</p>

          <p>Disk Usage: {diskFailureServer?.disk}%</p>

          <p>Health: {diskFailureServer?.diskHealth}</p>

          <p className="text-slate-400 text-sm mt-2">
            Replace disk within 48 hours.
          </p>

          <button
            onClick={() => setShowDiskAlert(false)}
            className="mt-3 bg-red-500 px-3 py-1 rounded-lg text-sm"
          >
            Dismiss
          </button>
        </div>
      )}
      <section className="mt-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">
              RefineryShield AI Dashboard
            </h1>
            <p className="text-sm text-slate-400">
              Last Updated: {lastUpdated}
            </p>

            <p className="text-slate-400 mt-2">
              Offline AI-based server overload and voltage surge prediction
              system
            </p>
          </div>

          <div className="flex gap-3">
            <div className="bg-red-500/10 text-red-400 px-4 py-2 rounded-xl font-semibold">
              {alerts.length} Active Alerts
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">
        <GaugeCard
          title="CPU Usage"
          value={latestServer?.cpu || 0}
          color="#facc15"
        />

        <GaugeCard
          title="RAM Usage"
          value={latestServer?.ram || 0}
          color="#facc15"
        />

        <GaugeCard
          title="Disk Usage"
          value={latestServer?.diskUsage || 0}
          color="#22c55e"
        />

        <HardDiskHealthCard />
      </section>
      <section className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Live Server Status</h2>

          <select
            value={selectedServer}
            onChange={(e) => setSelectedServer(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2"
          >
            <option value="All">All Servers</option>

            {servers.map((server) => (
              <option key={server.id} value={server.id}>
                {server.id}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {[...servers]
            .sort((a, b) => {
              const priority = {
                Critical: 1,
                Warning: 2,
                Healthy: 3,
              };

              return priority[a.status] - priority[b.status];
            })
            .map((server) => (
              <div
                key={server.id}
                onClick={() => setSelectedServerDetails(server)}
                className={`relative
                h-64
                p-5
                border
                rounded-b-2xl
                rounded-t-[50px]
                shadow-lg
             ${
               server.status === "Critical"
                 ? "bg-red-500/10 border-red-500 shadow-red-500/20"
                 : server.status === "Warning"
                   ? "bg-yellow-500/10 border-yellow-500 shadow-yellow-500/20"
                   : "bg-slate-900 border-green-500 shadow-green-500/20"
             }`}
              >
                <h3 className="font-bold text-xl">{server.id}</h3>

                <p className="text-cyan-400 text-sm mb-2">IP: {server.ip}</p>

                <p
                  className={
                    server.status === "Critical"
                      ? "text-red-400"
                      : server.status === "Warning"
                        ? "text-yellow-400"
                        : "text-green-400"
                  }
                >
                  {server.status}
                </p>

                <div className="mt-4 space-y-2">
                  <p className="text-cyan-400">CPU: {server.cpu}%</p>

                  <p className="text-yellow-400">RAM: {server.ram}%</p>

                  <p className="text-green-400">Disk: {server.disk}%</p>

                  <p className="text-purple-400">Health: {server.diskHealth}</p>
                </div>
              </div>
            ))}
        </div>
      </section>
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">
        <div className="xl:col-span-2">
          <PerformanceChart />
        </div>

        <NetworkInfoCard />

        <RiskPredictionCard />
      </section>

      <section className="mt-6">
        <RecentAlerts alerts={alerts.slice(0, 3)} />
        <AlertHistoryTable />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        <InfoBox title="ML Model" value="Isolation Forest + Rule Engine" />
        <InfoBox title="Deployment" value="Local Edge Server" />
        <InfoBox
          title="Data Source"
          value="Simulated Telemetry + Local Metrics"
        />
      </section>
    </>
  );
}

function ServerHealthPage({ serverData }) {
  return (
    <section className="mt-6">
      <h1 className="text-3xl font-bold">Server Health</h1>
      <p className="text-slate-400 mt-2">
        This page will receive CPU, RAM, disk, and network metrics from backend
        API.
      </p>

      <div className="bg-slate-900 rounded-2xl p-3 min-h-35 border border-slate-800 mt-6">
        <h2 className="text-xl font-semibold mb-5">Server Resource Usage</h2>

        <div className="space-y-6">
          {serverData.map((item) => (
            <div key={item.time} className="bg-slate-800 rounded-xl p-4">
              <p className="text-sm text-slate-400 mb-3">Time: {item.time}</p>

              <div className="space-y-2">
                <Progress label="CPU" value={item.cpu} color="bg-cyan-400" />
                <Progress label="RAM" value={item.ram} color="bg-yellow-400" />
                <Progress label="NET" value={item.net} color="bg-green-400" />
                <Progress label="DISK" value={item.disk} color="bg-red-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <ApiNote endpoint="GET /api/server-health" />
    </section>
  );
}

function MLPredictionPage() {
  const reasons = [
    "CPU usage increased continuously for last 25 minutes",
    "RAM crossed 85%",
    "Voltage crossed safe threshold of 250V",
    "Network load is rising compared to previous cycle",
  ];

  return (
    <section className="mt-6">
      <h1 className="text-3xl font-bold">ML Prediction</h1>
      <p className="text-slate-400 mt-2">
        This page will display prediction results received from the backend ML
        model.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6">
          <p className="text-slate-400">Server Crash Risk</p>
          <h2 className="text-3xl font-bold text-yellow-400 mt-3">Medium</h2>
          <p className="text-slate-500 mt-3">Confidence: 87%</p>
        </div>

        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
          <p className="text-slate-400">Voltage Surge Risk</p>
          <h2 className="text-3xl font-bold text-red-400 mt-3">High</h2>
          <p className="text-slate-500 mt-3">Confidence: 91%</p>
        </div>
      </div>

      <div className=" bg-slate-900 rounded-2xl p-4 border border-slate-800 mt-6">
        <h2 className="text-xl font-semibold">Model Output Explanation</h2>

        <p className="text-slate-400 mt-4">
          Model Used:{" "}
          <span className="text-cyan-400">Isolation Forest + Rule Engine</span>
        </p>

        <h3 className="text-lg font-semibold mt-5">Reasons</h3>
        <ul className="list-disc list-inside text-slate-400 mt-3 space-y-2">
          {reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>

        <h3 className="text-lg font-semibold mt-5">Recommended Action</h3>
        <p className="text-slate-400 mt-2">
          Reduce non-critical service load and verify UPS input voltage
          immediately.
        </p>
      </div>

      <ApiNote endpoint="GET /api/prediction" />
    </section>
  );
}

function ReportsPage() {
  const reports = [
    "Daily Server Health Report",
    "Voltage Surge Analysis Report",
    "ML Prediction Summary",
  ];

  return (
    <section className="mt-6">
      <h1 className="text-3xl font-bold">Reports</h1>
      <p className="text-slate-400 mt-2">
        Later this page can download PDF or CSV reports from backend.
      </p>

      <div className="space-y-4 mt-6">
        {reports.map((report) => (
          <div
            key={report}
            className="bg-slate-900 rounded-2xl p-3 min-h-35 border border-slate-800 flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold">{report}</h2>
              <p className="text-sm text-slate-400">Generated today</p>
            </div>

            <button className="bg-cyan-400 text-slate-950 px-4 py-2 rounded-xl font-semibold">
              Download
            </button>
          </div>
        ))}
      </div>

      <ApiNote endpoint="GET /api/reports" />
    </section>
  );
}

function SettingsPage() {
  const [settings, setSettings] = useState({
    cpuThreshold: 90,
    ramThreshold: 85,
    voltageThreshold: 250,
    networkThreshold: 80,
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert("Frontend settings saved. Later this will be sent to backend API.");
  };

  return (
    <section className="mt-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      <p className="text-slate-400 mt-2">
        Configure threshold values for alert and prediction logic.
      </p>

      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 mt-6 max-w-2xl">
        <div className="space-y-5">
          <InputField
            label="CPU Threshold (%)"
            name="cpuThreshold"
            value={settings.cpuThreshold}
            onChange={handleChange}
          />

          <InputField
            label="RAM Threshold (%)"
            name="ramThreshold"
            value={settings.ramThreshold}
            onChange={handleChange}
          />

          <InputField
            label="Voltage Threshold (V)"
            name="voltageThreshold"
            value={settings.voltageThreshold}
            onChange={handleChange}
          />

          <InputField
            label="Network Threshold (%)"
            name="networkThreshold"
            value={settings.networkThreshold}
            onChange={handleChange}
          />

          <button
            onClick={handleSave}
            className="bg-cyan-400 text-slate-950 px-5 py-3 rounded-xl font-semibold"
          >
            Save Settings
          </button>
        </div>
      </div>

      <ApiNote endpoint="POST /api/settings/thresholds" />
    </section>
  );
}

function RiskPredictionCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-3 min-h-35 border border-slate-800 shadow-lg">
      <h2 className="text-xl font-semibold mb-5">Risk Prediction</h2>

      <div className="space-y-6">
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4">
          <p className="text-slate-400 text-sm">Server Crash Risk</p>
          <h3 className="text-3xl font-bold text-yellow-400 mt-1">Medium</h3>
          <p className="text-sm text-slate-500 mt-2">
            Predicted overload possibility in next 10 minutes.
          </p>
        </div>
    
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4">
          <p className="text-slate-400 text-sm">Voltage Surge Risk</p>
          <h3 className="text-3xl font-bold text-red-400 mt-1">High</h3>
          <p className="text-sm text-slate-500 mt-2">
            Voltage fluctuation detected above safe limit.
          </p>
        </div>
      </div>
    </div>
  );
}

function RecentAlerts({ alerts }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg w-full">
      <h2 className="text-xl font-semibold mb-5">Recent Alerts</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {alerts.map((alert, index) => (
          <AlertItem key={index} alert={alert} />
        ))}
      </div>
    </div>
  );
}

function AlertItem({ alert }) {
  return (
    <div className="bg-slate-800 rounded-xl p-4">
      <div className="flex justify-between items-center mb-2">
        <span
          className={`text-xs px-3 py-1 rounded-full border ${
            alert.type === "Critical"
              ? "bg-red-500/10 text-red-400 border-red-500/30"
              : alert.type === "Warning"
                ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/30"
                : "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
          }`}
        >
          {alert.type}
        </span>

        <span className="text-xs text-slate-500">{alert.time}</span>
      </div>

      <p className="text-sm text-slate-300">{alert.message}</p>
    </div>
  );
}

function StatCard({ title, value, status, color }) {
  const styles = {
    green: "text-green-400 bg-green-500/10 border-green-500/30",
    yellow: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
    red: "text-red-400 bg-red-500/10 border-red-500/30",
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 min-h-35 shadow-lg">
      <div className="flex justify-between items-center">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center border ${styles[color]}`}
        >
          ●
        </div>

        <span
          className={`text-xs px-3 py-1 rounded-full border ${styles[color]}`}
        >
          {status}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-slate-400 text-sm">{title}</p>
        <h2 className="text-3xl font-bold mt-1">{value}</h2>
      </div>
    </div>
  );
}

function Progress({ label, value, color }) {
  return (
    <div className="grid grid-cols-12 gap-2 items-center">
      <span className="col-span-2 text-xs text-slate-500">{label}</span>

      <div className="col-span-8 h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`${color} h-full rounded-full`}
          style={{ width: `${value}%` }}
        ></div>
      </div>

      <span className="col-span-2 text-xs text-slate-400">{value}%</span>
    </div>
  );
}

function InfoBox({ title, value }) {
  return (
    <div className="bg-slate-900rounded-2xl p-3 min-h-35 border border-slate-800">
      <p className="text-sm text-slate-400">{title}</p>
      <h3 className="text-lg font-semibold mt-2 text-cyan-400">{value}</h3>
    </div>
  );
}

function InputField({ label, name, value, onChange }) {
  return (
    <div>
      <label className="block text-sm text-slate-400 mb-2">{label}</label>
      <input
        type="number"
        name={name}
        value={value}
        onChange={onChange}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
      />
    </div>
  );
}

function ApiNote({ endpoint }) {
  return (
    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4 mt-6">
      <p className="text-sm text-cyan-400">
        Backend API Integration Point:{" "}
        <span className="font-semibold">{endpoint}</span>
      </p>
    </div>
  );
}

export default App;
