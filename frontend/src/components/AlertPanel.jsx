import { AlertTriangle } from "lucide-react";

function AlertPanel({ servers = [] }) {
  const alerts = [];

  servers.forEach((server) => {
    if (server.cpu > 85) {
      alerts.push({
        time: new Date().toLocaleTimeString(),
        message: `${server.serverName} CPU crossed 85%`,
        level: "Critical",
        color: "bg-red-500 text-white",
      });
    }

    if (server.ram > 85) {
      alerts.push({
        time: new Date().toLocaleTimeString(),
        message: `${server.serverName} RAM crossed 85%`,
        level: "Warning",
        color: "bg-yellow-500 text-black",
      });
    }

    if (server.diskUsage > 90) {
      alerts.push({
        time: new Date().toLocaleTimeString(),
        message: `${server.serverName} Disk usage crossed 90%`,
        level: "Critical",
        color: "bg-red-500 text-white",
      });
    }

    if (server.faultyDisk && server.faultyDisk !== "None") {
      alerts.push({
        time: new Date().toLocaleTimeString(),
        message: `${server.serverName} reported faulty disk: ${server.faultyDisk}`,
        level: "Critical",
        color: "bg-red-600 text-white",
      });
    }
  });

  return (
    <div className="bg-slate-900 rounded-2xl p-3 min-h-35 shadow-lg border border-slate-800">
      <div className="flex items-center gap-3 mb-4">
        <AlertTriangle className="text-red-400" />
        <h2 className="text-xl font-semibold">Recent Alerts</h2>
      </div>

      <div className="grid gap-4">
        {alerts.length === 0 ? (
          <div className="text-green-400 text-center py-6">
            No active alerts
          </div>
        ) : (
          alerts.map((alert, index) => (
            <div key={index} className="bg-slate-800 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span
                  className={`text-xs px-3 py-1 rounded-full ${alert.color}`}
                >
                  {alert.level}
                </span>

                <span className="text-xs text-slate-500">{alert.time}</span>
              </div>

              <p className="text-sm text-slate-300">{alert.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AlertPanel;
