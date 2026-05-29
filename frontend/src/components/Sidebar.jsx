import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Server Health", path: "/server-health" },
    { name: "Power Monitor", path: "/power-monitor" },
    { name: "ML Prediction", path: "/ml-prediction" },
    { name: "Alerts", path: "/alerts" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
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
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block w-full px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-cyan-400 text-slate-950 font-semibold"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            {item.name}
          </NavLink>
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
  );
}

export default Sidebar;