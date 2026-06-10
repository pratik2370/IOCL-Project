import indianOilLogo from "./assets/indian-oil-logo.png";
import PerformanceChart from "./components/PerformanceChart";
import LiveServers from "./Pages/LiveServers";
import { useState, useEffect } from "react";
import {
  getServerHealth,
  getPrediction,
} from "./Services/api";
import Alerts from "./Pages/Alerts";
import GaugeCard from "./components/GaugeCard.jsx";
import HardDiskHealthCard from "./components/HardDiskHealthCard";
import NetworkInfoCard from "./components/NetworkInfoCard";
import AlertHistoryTable from "./components/AlertHistoryTable";
import ServerDetailsModal from "./components/ServerDetailsModal";
import Reports from "./Pages/Reports";
import LanDevices from "./Pages/LanDevices";
import MLPrediction from "./Pages/MLPrediction";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedServer, setSelectedServer] = useState("All");
  const [notification, setNotification] = useState(null);
  const [selectedServerDetails, setSelectedServerDetails] = useState(null);
  const [lastUpdated, setLastUpdated] = useState("");
  const [currentDateTime, setCurrentDateTime] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loggedInEmployee, setLoggedInEmployee] = useState(null);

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
  if (!isAuthenticated) {
    return;
  }

  loadData();

  const interval = setInterval(() => {
    loadData();
  }, 5000);

  return () => clearInterval(interval);
}, [isAuthenticated]);

useEffect(() => {
  const updateDateTime = () => {
    const now = new Date();

    const formattedDateTime = now.toLocaleString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setCurrentDateTime(formattedDateTime);
  };

  updateDateTime();

  const timer = setInterval(updateDateTime, 1000);

  return () => clearInterval(timer);
}, []);

const loadData = async () => {
  try {
    const serverResponse = await getServerHealth();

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
};
  if (!isAuthenticated) {
  return (
    <AuthPage
      logo={indianOilLogo}
      onLogin={(employeeData) => {
        setLoggedInEmployee(employeeData);
        setIsAuthenticated(true);
        setActivePage("Dashboard");
      }}
    />
  );
}

  return (
    <>
     <TickerStyles />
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

         <div className="mt-auto space-y-4">
  {sidebarOpen && loggedInEmployee && (
    <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
      <p className="text-xs text-slate-400">Logged in as</p>

      <h3 className="text-sm font-semibold text-cyan-400 mt-1">
        {loggedInEmployee.employeeName}
      </h3>

      <p className="text-xs text-slate-500 mt-1">
        ID: {loggedInEmployee.employeeId}
      </p>

      <button
        onClick={() => {
          setIsAuthenticated(false);
          setLoggedInEmployee(null);
          setActivePage("Dashboard");
        }}
        className="mt-3 w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-2 rounded-xl text-sm font-semibold"
      >
        Logout
      </button>
    </div>
  )}

  <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
    <p className="text-sm text-slate-400">System Mode</p>
    <h3 className="text-lg font-semibold text-green-400">
      Offline Local
    </h3>
    <p className="text-xs text-slate-500 mt-1">
      Running inside secure refinery LAN
    </p>
  </div>
</div>
        </aside>

  <main className="flex-1 overflow-y-auto">
  <div className="sticky top-0 z-40 bg-gradient-to-r from-orange-600 via-slate-900 to-cyan-600 border-b border-cyan-400/30 overflow-hidden shadow-lg">
    <div className="whitespace-nowrap animate-[tickerMove_22s_linear_infinite] py-2 text-sm md:text-base font-semibold tracking-wide">
      <span className="mx-10 text-white">
        🛢️ Indian Oil Corporation Limited
      </span>

      <span className="mx-10 text-cyan-100">
        Guwahati Refinery Server Monitoring System
      </span>

      <span className="mx-10 text-yellow-100">
        Today: {currentDateTime}
      </span>

      <span className="mx-10 text-green-100">
        Secure Offline LAN Monitoring Active
      </span>
    </div>
  </div>

  <div className="p-6">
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

    {activePage === "ML Prediction" && <MLPrediction />}

    {activePage === "Alerts" && <Alerts />}

    {activePage === "Reports" && <Reports />}

    {activePage === "Settings" && <SettingsPage />}
  </div>
</main>
        <ServerDetailsModal
          server={selectedServerDetails}
          onClose={() => setSelectedServerDetails(null)}
        />
      </div>
    </>
  );
}
function AuthPage({ onLogin, logo }) {
  const [formData, setFormData] = useState({
    employeeName: "",
    employeeId: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.employeeName.trim() ||
      !formData.employeeId.trim() ||
      !formData.password.trim()
    ) {
      setError("Please enter employee name, employee ID and password.");
      return;
    }

    if (formData.password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      onLogin({
        employeeName: formData.employeeName,
        employeeId: formData.employeeId,
      });

      setIsLoading(false);
    }, 900);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950"></div>

      <div className="absolute inset-0 auth-grid opacity-20"></div>
      <div className="absolute inset-0 auth-scan-line"></div>

      <div className="absolute top-10 left-10 w-60 h-60 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>

      <FloatingParticle className="top-[14%] left-[18%]" color="bg-orange-400" />
      <FloatingParticle className="top-[24%] right-[18%]" color="bg-cyan-400" />
      <FloatingParticle className="bottom-[20%] left-[25%]" color="bg-green-400" />
      <FloatingParticle className="bottom-[28%] right-[12%]" color="bg-red-400" />
      <FloatingParticle className="top-[60%] left-[8%]" color="bg-yellow-400" />

      <div className="absolute top-8 right-8 hidden lg:flex items-center gap-3 bg-slate-900/70 border border-green-500/30 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-lg">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400"></span>
        </span>

        <p className="text-sm text-green-400 font-semibold">
          Secure Local Access
        </p>
      </div>

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="hidden lg:block">
          <div className="relative bg-slate-900/60 border border-slate-700/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/5 to-transparent animate-[authShine_5s_linear_infinite]"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-3xl font-black shadow-lg shadow-orange-500/30 animate-[authFloat_4s_ease-in-out_infinite]">
                  R
                </div>

                <div>
                  <h1 className="text-4xl font-bold">RefineryShield AI</h1>
                  <p className="text-slate-400 mt-1">
                    Secure refinery monitoring dashboard
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                <AuthMiniCard title="Mode" value="Offline" color="text-green-400" />
                <AuthMiniCard title="Access" value="Protected" color="text-cyan-400" />
                <AuthMiniCard title="Risk" value="AI Based" color="text-orange-400" />
              </div>

              <div className="mt-8 space-y-5">
                <AuthFeature
                  icon="🛡️"
                  title="Employee Authentication"
                  description="Access is protected using employee name, employee ID and password."
                />

                <AuthFeature
                  icon="🧠"
                  title="AI Safety Intelligence"
                  description="Designed for overload prediction, disk health monitoring and resource risk alerts."
                />

                <AuthFeature
                  icon="📡"
                  title="Secure Refinery LAN"
                  description="Frontend connects to backend services inside a controlled refinery network."
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative bg-slate-900/75 border border-slate-700/80 backdrop-blur-2xl rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/40 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-cyan-500/10"></div>
          <div className="absolute -inset-[1px] rounded-3xl auth-border-glow pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 mb-5 [perspective:1000px]">
                <div className="absolute inset-0 rounded-full border border-orange-400/40 animate-[authRingRotate_8s_linear_infinite]"></div>
                <div className="absolute inset-3 rounded-full border border-cyan-400/30 animate-[authRingReverse_10s_linear_infinite]"></div>
                <div className="absolute inset-6 rounded-full border border-white/10"></div>

                <div className="w-full h-full rounded-full animate-[authLogoSpin_6s_linear_infinite] [transform-style:preserve-3d] flex items-center justify-center">
  <img
    src={logo}
    alt="Indian Oil Logo"
    className="w-24 h-24 object-contain drop-shadow-[0_0_25px_rgba(249,115,22,0.65)]"
  />
</div>

                <div className="absolute inset-0 rounded-full bg-orange-400/20 blur-2xl -z-10 animate-pulse"></div>
              </div>

              <h2 className="text-3xl font-bold text-center">
                Employee Authentication
              </h2>

              <p className="text-slate-400 text-center mt-2 max-w-md">
                Enter your credentials to access the RefineryShield AI dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <AuthInput
                label="Employee Name"
                name="employeeName"
                placeholder="Enter employee full name"
                value={formData.employeeName}
                onChange={handleChange}
                icon="👤"
              />

              <AuthInput
                label="Employee ID"
                name="employeeId"
                placeholder="Example: IOCL-EMP-1024"
                value={formData.employeeId}
                onChange={handleChange}
                icon="🪪"
              />

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Password
                </label>

                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-400 transition">
                    🔒
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-slate-950/80 border border-slate-700 rounded-2xl pl-12 pr-24 py-3 outline-none focus:border-orange-400 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-cyan-400 hover:text-cyan-300"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/40 text-red-400 rounded-2xl px-4 py-3 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full rounded-2xl py-3 font-bold shadow-lg shadow-orange-500/20 transition transform ${
                  isLoading
                    ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white hover:-translate-y-0.5"
                }`}
              >
                {isLoading ? "Authenticating..." : "Access Dashboard"}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                Protected access for refinery monitoring prototype
              </div>
            </form>
          </div>
        </div>
      </div>

      <style>
        {`
          .auth-grid {
            background-image:
              linear-gradient(rgba(34, 211, 238, 0.12) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 211, 238, 0.12) 1px, transparent 1px);
            background-size: 60px 60px;
            animation: authGridMove 18s linear infinite;
          }

          .auth-scan-line {
            background: linear-gradient(
              to bottom,
              transparent,
              rgba(34, 211, 238, 0.08),
              transparent
            );
            height: 220px;
            animation: authScanMove 7s ease-in-out infinite;
          }

          .auth-border-glow {
            background: linear-gradient(
              120deg,
              rgba(249, 115, 22, 0.45),
              rgba(34, 211, 238, 0.15),
              rgba(239, 68, 68, 0.35)
            );
            opacity: 0.35;
            filter: blur(18px);
          }

          @keyframes authLogoSpin {
            0% {
              transform: rotateY(0deg) rotateX(8deg);
            }
            50% {
              transform: rotateY(180deg) rotateX(-8deg);
            }
            100% {
              transform: rotateY(360deg) rotateX(8deg);
            }
          }

          @keyframes authGridMove {
            0% {
              background-position: 0 0;
            }
            100% {
              background-position: 120px 120px;
            }
          }

          @keyframes authScanMove {
            0% {
              transform: translateY(-260px);
            }
            50% {
              transform: translateY(100vh);
            }
            100% {
              transform: translateY(-260px);
            }
          }

          @keyframes authRingRotate {
            0% {
              transform: rotate(0deg) scale(1);
            }
            100% {
              transform: rotate(360deg) scale(1.04);
            }
          }

          @keyframes authRingReverse {
            0% {
              transform: rotate(360deg) scale(1.02);
            }
            100% {
              transform: rotate(0deg) scale(1);
            }
          }

          @keyframes authShine {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(100%);
            }
          }

          @keyframes authFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          @keyframes authParticleFloat {
            0%, 100% {
              transform: translateY(0) scale(1);
              opacity: 0.5;
            }
            50% {
              transform: translateY(-20px) scale(1.2);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}

function AuthInput({ label, name, placeholder, value, onChange, icon }) {
  return (
    <div>
      <label className="block text-sm text-slate-300 mb-2">{label}</label>

      <div className="relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-400 transition">
          {icon}
        </span>

        <input
          type="text"
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full bg-slate-950/80 border border-slate-700 rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-orange-400 transition"
        />
      </div>
    </div>
  );
}

function AuthFeature({ icon, title, description }) {
  return (
    <div className="bg-slate-950/70 border border-slate-700 rounded-2xl p-4 hover:border-cyan-500/40 transition hover:-translate-y-1">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
          {icon}
        </div>

        <div>
          <h3 className="font-semibold text-cyan-400">{title}</h3>
          <p className="text-sm text-slate-400 mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
}

function AuthMiniCard({ title, value, color }) {
  return (
    <div className="bg-slate-950/70 border border-slate-700 rounded-2xl p-3">
      <p className="text-xs text-slate-500">{title}</p>
      <h3 className={`text-sm font-bold mt-1 ${color}`}>{value}</h3>
    </div>
  );
}

function FloatingParticle({ className, color }) {
  return (
    <div
      className={`absolute ${className} w-3 h-3 rounded-full ${color} shadow-lg animate-[authParticleFloat_5s_ease-in-out_infinite]`}
    ></div>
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

  const latestServer =
    serverData && serverData.length > 0
      ? serverData[0]
      : {
          cpu: 0,
          ram: 0,
          diskUsage: 0,
        };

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
              Offline AI-powered server monitoring, risk prediction and resource forecasting system designed for refinery environments without internet access.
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
        <InfoBox
          title="AI Stack"
          value="IF + XGBoost | LSTM + XGBoost"
        />
        <InfoBox title="Deployment" value="Local Edge Server" />
        <InfoBox
          title="Data Source"
          value="Monitoring Agents + Local Metrics"
        />
      </section>
    </>
  );
}

function RecentAlerts({ alerts }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg w-full">
      <h2 className="text-xl font-semibold mb-5">Recent Alerts</h2>

      <div className="space-y-3">
        {alerts.length > 0 ? (
          alerts.map((alert, index) => (
            <AlertItem key={index} alert={alert} />
          ))
        ) : (
          <p className="text-slate-400">No active alerts</p>
        )}
      </div>
    </div>
  );
}

function AlertItem({ alert }) {
  return (
    <div className="bg-slate-800 rounded-xl p-4 flex justify-between items-center">
      <div>
        <p className="font-semibold">{alert.message}</p>
        <p className="text-xs text-slate-500">{alert.time}</p>
      </div>

      <span
        className={`px-3 py-1 rounded-full text-xs ${
          alert.type === "Critical"
            ? "bg-red-500/20 text-red-400"
            : "bg-yellow-500/20 text-yellow-400"
        }`}
      >
        {alert.type}
      </span>
    </div>
  );
}

function SettingsPage() {
  const [settings, setSettings] = useState({
    cpuThreshold: 90,
    ramThreshold: 85,
    voltageThreshold: 250,
    networkThreshold: 80,
  });

  const [newServer, setNewServer] = useState({
    serverName: "",
    ipAddress: "",
    serverType: "RAID5",
    adminPassword: "",
  });

  const [registeredServers, setRegisteredServers] = useState([]);

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleServerChange = (e) => {
    setNewServer({
      ...newServer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert("Frontend settings saved. Later this will be sent to backend API.");
  };

  const handleAddServer = (e) => {
    e.preventDefault();

    if (
      !newServer.serverName.trim() ||
      !newServer.ipAddress.trim() ||
      !newServer.adminPassword.trim()
    ) {
      alert("Please enter server name, IP address and admin password.");
      return;
    }

    const serverData = {
      id: Date.now(),
      serverName: newServer.serverName,
      ipAddress: newServer.ipAddress,
      serverType: newServer.serverType,
      adminPassword: newServer.adminPassword,
    };

    setRegisteredServers([serverData, ...registeredServers]);

    setNewServer({
      serverName: "",
      ipAddress: "",
      serverType: "RAID5",
      adminPassword: "",
    });

    alert("Server registered successfully.");
  };

  return (
    <section className="mt-6">
      <h1 className="text-3xl font-bold">Settings</h1>

      <p className="text-slate-400 mt-2">
        Configure threshold values, register new servers, and manage system
        access settings.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
        <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
          <h2 className="text-xl font-semibold mb-4">
            Alert Threshold Configuration
          </h2>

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
              className="bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-5 py-3 rounded-xl font-semibold transition"
            >
              Save Settings
            </button>
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
          <h2 className="text-xl font-semibold mb-4">Register New Server</h2>

          <p className="text-sm text-slate-400 mb-5">
            Add a new server by entering its name, IP address, storage type and
            admin password for protected access.
          </p>

          <form onSubmit={handleAddServer} className="space-y-5">
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Server Name
              </label>

              <input
                type="text"
                name="serverName"
                value={newServer.serverName}
                onChange={handleServerChange}
                placeholder="Example: SERVER-05"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Server IP Address
              </label>

              <input
                type="text"
                name="ipAddress"
                value={newServer.ipAddress}
                onChange={handleServerChange}
                placeholder="Example: 192.168.1.105"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Server Type
              </label>

              <select
                name="serverType"
                value={newServer.serverType}
                onChange={handleServerChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              >
                <option value="RAID5">RAID5</option>
                <option value="RAID6">RAID6</option>
                <option value="RAID10">RAID10</option>
                <option value="Standalone">Standalone</option>
                <option value="Database Server">Database Server</option>
                <option value="Application Server">Application Server</option>
                <option value="Backup Server">Backup Server</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Admin Password
              </label>

              <input
                type="password"
                name="adminPassword"
                value={newServer.adminPassword}
                onChange={handleServerChange}
                placeholder="Set admin password"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-5 py-3 rounded-xl font-semibold transition"
            >
              Add Server
            </button>
          </form>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 mt-6">
        <h2 className="text-xl font-semibold mb-4">Registered Servers</h2>

        {registeredServers.length === 0 ? (
          <p className="text-slate-400 text-sm">
            No new servers registered yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {registeredServers.map((server) => (
              <div
                key={server.id}
                className="bg-slate-800 border border-slate-700 rounded-2xl p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">
                    {server.serverName}
                  </h3>

                  <span className="text-xs bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 px-3 py-1 rounded-full">
                    {server.serverType}
                  </span>
                </div>

                <p className="text-sm text-slate-400 mt-3">IP Address</p>
                <p className="text-cyan-400 font-semibold">
                  {server.ipAddress}
                </p>

                <p className="text-sm text-slate-400 mt-3">Access</p>
                <p className="text-green-400 text-sm font-semibold">
                  Admin password configured
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <ApiNote endpoint="POST /api/settings/thresholds | POST /api/servers/register" />
    </section>
  );
}

 

function RiskPredictionCard() {
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
  loadPrediction();

  const interval = setInterval(() => {
    loadPrediction();
  }, 5000);

  return () => clearInterval(interval);
}, []);

  const loadPrediction = async () => {
    try {
      const data = await getPrediction();
      setPrediction(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!prediction) {
    return (
      <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800">
        Loading AI prediction...
      </div>
    );
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg">

      <h2 className="text-xl font-semibold mb-5">
        Live ML Prediction
      </h2>

      <div className="text-slate-400 text-sm mb-4 space-y-1">
        <p>Model 1: Isolation Forest + XGBoost (Risk Prediction)</p>

        <p>Model 2: XGBoost Regressor + LSTM Ensemble (Resource Forecasting)</p>

        <p>Model 3: Isolation Forest + XGBoost (HDD Failure Prediction)</p>
      </div>

      <div className="space-y-4">

        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4">
          <p className="text-slate-400 text-sm">
            Server Risk Level
          </p>

          <h3 className="text-3xl font-bold text-yellow-400 mt-1">
            {prediction.serverRisk}
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Confidence: {prediction.serverConfidence}%
          </p>
        </div>

        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4">
          <p className="text-slate-400 text-sm">
            Predicted Resource Usage
          </p>

          <h3 className="text-lg font-bold text-cyan-400 mt-1">
            CPU {prediction.predictedCPU?.toFixed(1)}%
          </h3>

          <h3 className="text-lg font-bold text-yellow-400 mt-1">
            RAM {prediction.predictedRAM?.toFixed(1)}%
          </h3>

          <h3 className="text-lg font-bold text-blue-400 mt-1">
            Storage {prediction.predictedStorage?.toFixed(1)}%
          </h3>
        </div>

        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4">
          <p className="text-slate-400 text-sm">
            Hard Disk Failure Risk
          </p>

          <h3
            className={`text-3xl font-bold mt-1 ${
            prediction.hddStatus === "Healthy"
              ? "text-green-400"
              : "text-red-400"
            }`}
          >
            {prediction.hddStatus}
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Prediction: {prediction.hddPrediction === 1
              ? "Failure Risk Detected"
              : "No Failure Indicators"}
          </p>
        </div>
      </div>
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
    <div className="bg-slate-900 rounded-2xl p-3 min-h-35 border border-slate-800">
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
function TickerStyles() {
  return (
    <style>
      {`
        @keyframes tickerMove {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}
    </style>
  );
}
export default App;
