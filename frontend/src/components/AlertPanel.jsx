import { AlertTriangle } from "lucide-react";

function AlertPanel() {
  const alerts = [
    {
      level: "Critical",
      message: "Voltage crossed 250V safe threshold",
      time: "10:25 AM",
      color: "text-red-400 bg-red-500/10",
    },
    {
      level: "Warning",
      message: "RAM usage above 80%",
      time: "10:20 AM",
      color: "text-yellow-400 bg-yellow-500/10",
    },
    {
      level: "Warning",
      message: "CPU load rising continuously",
      time: "10:18 AM",
      color: "text-yellow-400 bg-yellow-500/10",
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-3 min-h-35 shadow-lg border border-slate-800">
      <div className="flex items-center gap-3 mb-4">
        <AlertTriangle className="text-red-400" />
        <h2 className="text-xl font-semibold">Recent Alerts</h2>
      </div>

      <div className="grid grid-rows-3 gap-4 h-full">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-xl p-4 h-full flex flex-col justify-between"
          >
            <div className="flex justify-between items-center mb-2">
              <span className={`text-xs px-3 py-1 rounded-full ${alert.color}`}>
                {alert.level}
              </span>
              <span className="text-xs text-slate-500">{alert.time}</span>
            </div>
            <p className="text-sm text-slate-300">{alert.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AlertPanel;