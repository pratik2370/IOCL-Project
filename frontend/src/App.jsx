import { useState } from "react";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    "Dashboard",
    "Server Health",
    "Power Monitor",
    "ML Prediction",
    "Alerts",
    "Reports",
    "Settings",
  ];

  const serverData = [
    { time: "10:00", cpu: 42, ram: 48, net: 35, disk: 55 },
    { time: "10:05", cpu: 55, ram: 58, net: 46, disk: 60 },
    { time: "10:10", cpu: 67, ram: 70, net: 55, disk: 66 },
    { time: "10:15", cpu: 76, ram: 78, net: 63, disk: 70 },
    { time: "10:20", cpu: 84, ram: 86, net: 72, disk: 76 },
    { time: "10:25", cpu: 91, ram: 89, net: 80, disk: 81 },
  ];

  const voltageData = [
    { time: "10:00", voltage: 229, current: 4.2, upsLoad: 45 },
    { time: "10:05", voltage: 232, current: 4.8, upsLoad: 52 },
    { time: "10:10", voltage: 238, current: 5.2, upsLoad: 61 },
    { time: "10:15", voltage: 242, current: 5.9, upsLoad: 72 },
    { time: "10:20", voltage: 247, current: 6.4, upsLoad: 81 },
    { time: "10:25", voltage: 252, current: 7.1, upsLoad: 89 },
  ];

  const alerts = [
    { type: "Critical", message: "Voltage crossed 250V safe threshold", time: "10:25 AM" },
    { type: "Warning", message: "RAM usage crossed 85%", time: "10:20 AM" },
    { type: "Warning", message: "CPU load rising continuously", time: "10:18 AM" },
    { type: "Info", message: "System running in offline local mode", time: "10:10 AM" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <aside className="hidden lg:flex w-72 bg-slate-900 border-r border-slate-800 p-5 flex-col">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 bg-cyan-400 rounded-2xl flex items-center justify-center text-slate-950 text-2xl font-bold">
            R
          </div>

          <div>
            <h2 className="text-xl font-bold">RefineryShield</h2>
            <p className="text-xs text-slate-400">AI Safety Monitor</p>
          </div>
        </div>

        <nav className="space-y-3">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActivePage(item)}
              className={`w-full text-left px-4 py-3 rounded-xl transition ${
                activePage === item
                  ? "bg-cyan-400 text-slate-950 font-semibold"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-auto bg-slate-800 rounded-2xl p-4 border border-slate-700">
          <p className="text-sm text-slate-400">System Mode</p>
          <h3 className="text-lg font-semibold text-green-400">Offline Local</h3>
          <p className="text-xs text-slate-500 mt-1">
            Running inside secure refinery LAN
          </p>
        </div>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        <Navbar />

        {activePage === "Dashboard" && (
          <DashboardPage
            serverData={serverData}
            voltageData={voltageData}
            alerts={alerts}
          />
        )}

        {activePage === "Server Health" && <ServerHealthPage serverData={serverData} />}

        {activePage === "Power Monitor" && <PowerMonitorPage voltageData={voltageData} />}

        {activePage === "ML Prediction" && <MLPredictionPage />}

        {activePage === "Alerts" && <AlertsPage alerts={alerts} />}

        {activePage === "Reports" && <ReportsPage />}

        {activePage === "Settings" && <SettingsPage />}
      </main>
    </div>
  );
}

function Navbar() {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4">
      <div>
        <p className="text-sm text-slate-400">Control Room Monitoring</p>
        <h2 className="font-semibold">Guwahati Refinery Prototype</h2>
      </div>

      <div className="flex items-center gap-3">
        <span className="bg-green-500/10 text-green-400 px-4 py-2 rounded-xl text-sm font-medium">
          Offline Mode
        </span>

        <span className="bg-red-500/10 text-red-400 px-4 py-2 rounded-xl text-sm font-medium">
          3 Active Alerts
        </span>
      </div>
    </div>
  );
}

function DashboardPage({ serverData, voltageData, alerts }) {
  const latestServer = serverData[serverData.length - 1];
  const latestVoltage = voltageData[voltageData.length - 1];

  return (
    <>
      <section className="mt-6">
        <h1 className="text-3xl md:text-4xl font-bold">
          RefineryShield AI Dashboard
        </h1>
        <p className="text-slate-400 mt-2">
          Offline AI-based server overload and voltage surge prediction system
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">
        <StatCard title="CPU Usage" value={`${latestServer.cpu}%`} status="Warning" color="yellow" />
        <StatCard title="RAM Usage" value={`${latestServer.ram}%`} status="Warning" color="yellow" />
        <StatCard title="Network Load" value={`${latestServer.net}%`} status="Normal" color="green" />
        <StatCard title="Voltage Level" value={`${latestVoltage.voltage}V`} status="Critical" color="red" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">
        <div className="xl:col-span-2 bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-semibold">Server Load Trend</h2>
              <p className="text-sm text-slate-400">
                CPU, RAM and network traffic monitoring
              </p>
            </div>
            <span className="text-cyan-400 text-sm">Live Telemetry</span>
          </div>

          <div className="space-y-5">
            {serverData.map((item) => (
              <div key={item.time} className="grid grid-cols-12 gap-3 items-center">
                <p className="col-span-2 text-sm text-slate-400">{item.time}</p>

                <div className="col-span-10 space-y-2">
                  <Progress label="CPU" value={item.cpu} color="bg-cyan-400" />
                  <Progress label="RAM" value={item.ram} color="bg-yellow-400" />
                  <Progress label="NET" value={item.net} color="bg-green-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <RiskPredictionCard />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">
        <VoltageChart voltageData={voltageData} />

        <RecentAlerts alerts={alerts.slice(0, 3)} />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        <InfoBox title="ML Model" value="Isolation Forest + Rule Engine" />
        <InfoBox title="Deployment" value="Local Edge Server" />
        <InfoBox title="Data Source" value="Simulated Telemetry + Local Metrics" />
      </section>
    </>
  );
}

function ServerHealthPage({ serverData }) {
  return (
    <section className="mt-6">
      <h1 className="text-3xl font-bold">Server Health</h1>
      <p className="text-slate-400 mt-2">
        This page will receive CPU, RAM, disk, and network metrics from backend API.
      </p>

      <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 mt-6">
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

function PowerMonitorPage({ voltageData }) {
  return (
    <section className="mt-6">
      <h1 className="text-3xl font-bold">Power Monitor</h1>
      <p className="text-slate-400 mt-2">
        This page will receive voltage, current, and UPS readings from backend API.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {voltageData.map((item) => (
          <div
            key={item.time}
            className={`rounded-2xl p-5 border ${
              item.voltage >= 250
                ? "bg-red-500/10 border-red-500/30"
                : "bg-slate-900 border-slate-800"
            }`}
          >
            <p className="text-sm text-slate-400">{item.time}</p>
            <h2
              className={`text-3xl font-bold mt-2 ${
                item.voltage >= 250 ? "text-red-400" : "text-yellow-400"
              }`}
            >
              {item.voltage}V
            </h2>
            <p className="text-sm text-slate-400 mt-2">Current: {item.current}A</p>
            <p className="text-sm text-slate-400">UPS Load: {item.upsLoad}%</p>
          </div>
        ))}
      </div>

      <ApiNote endpoint="GET /api/power-status" />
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
        This page will display prediction results received from the backend ML model.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6">
          <p className="text-slate-400">Server Crash Risk</p>
          <h2 className="text-5xl font-bold text-yellow-400 mt-3">Medium</h2>
          <p className="text-slate-500 mt-3">Confidence: 87%</p>
        </div>

        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
          <p className="text-slate-400">Voltage Surge Risk</p>
          <h2 className="text-5xl font-bold text-red-400 mt-3">High</h2>
          <p className="text-slate-500 mt-3">Confidence: 91%</p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 mt-6">
        <h2 className="text-xl font-semibold">Model Output Explanation</h2>

        <p className="text-slate-400 mt-4">
          Model Used: <span className="text-cyan-400">Isolation Forest + Rule Engine</span>
        </p>

        <h3 className="text-lg font-semibold mt-5">Reasons</h3>
        <ul className="list-disc list-inside text-slate-400 mt-3 space-y-2">
          {reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>

        <h3 className="text-lg font-semibold mt-5">Recommended Action</h3>
        <p className="text-slate-400 mt-2">
          Reduce non-critical service load and verify UPS input voltage immediately.
        </p>
      </div>

      <ApiNote endpoint="GET /api/prediction" />
    </section>
  );
}

function AlertsPage({ alerts }) {
  return (
    <section className="mt-6">
      <h1 className="text-3xl font-bold">Alerts</h1>
      <p className="text-slate-400 mt-2">
        This page will display warning, critical, and information alerts from backend.
      </p>

      <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 mt-6">
        <div className="space-y-4">
          {alerts.map((alert, index) => (
            <AlertItem key={index} alert={alert} />
          ))}
        </div>
      </div>

      <ApiNote endpoint="GET /api/alerts" />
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
            className="bg-slate-900 rounded-2xl p-5 border border-slate-800 flex justify-between items-center"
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

      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 mt-6 max-w-2xl">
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
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg">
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

function VoltageChart({ voltageData }) {
  return (
    <div className="xl:col-span-2 bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Voltage Monitoring</h2>
          <p className="text-sm text-slate-400">
            Power fluctuation and surge prediction
          </p>
        </div>
        <span className="text-red-400 text-sm">Threshold: 250V</span>
      </div>

      <div className="grid grid-cols-6 gap-4 items-end h-72 border-b border-slate-700 pb-3">
        {voltageData.map((item) => {
          const height = ((item.voltage - 220) / 40) * 100;

          return (
            <div key={item.time} className="flex flex-col items-center gap-2">
              <p
                className={`text-sm font-semibold ${
                  item.voltage >= 250 ? "text-red-400" : "text-yellow-400"
                }`}
              >
                {item.voltage}V
              </p>

              <div className="w-full bg-slate-800 rounded-t-xl h-56 flex items-end overflow-hidden">
                <div
                  className={`w-full rounded-t-xl ${
                    item.voltage >= 250 ? "bg-red-500" : "bg-yellow-400"
                  }`}
                  style={{ height: `${height}%` }}
                ></div>
              </div>

              <p className="text-xs text-slate-500">{item.time}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RecentAlerts({ alerts }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg">
      <h2 className="text-xl font-semibold mb-5">Recent Alerts</h2>

      <div className="space-y-4">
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
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex justify-between items-center">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center border ${styles[color]}`}
        >
          ●
        </div>

        <span className={`text-xs px-3 py-1 rounded-full border ${styles[color]}`}>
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
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800">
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
        Backend API Integration Point: <span className="font-semibold">{endpoint}</span>
      </p>
    </div>
  );
}

export default App;