function AlertHistoryTable() {
  const alerts = [
    {
      server: "SERVER-03",
      alert: "CPU Usage 92%",
      severity: "Critical",
      time: "10:25 AM",
    },
    {
      server: "SERVER-02",
      alert: "RAM Usage 85%",
      severity: "Warning",
      time: "10:20 AM",
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800">
      <h3 className="text-xl font-semibold mb-4">Alert History</h3>

      <table className="w-full">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700">
            <th className="text-left p-2">Server</th>
            <th className="text-left p-2">Alert</th>
            <th className="text-left p-2">Severity</th>
            <th className="text-left p-2">Time</th>
          </tr>
        </thead>

        <tbody>
          {alerts.map((alert, index) => (
            <tr key={index} className="border-b border-slate-800">
              <td className="p-2">{alert.server}</td>
              <td className="p-2">{alert.alert}</td>
              <td className="p-2">
                <span
                  className={
                    alert.severity === "Critical"
                      ? "text-red-400"
                      : "text-yellow-400"
                  }
                >
                  {alert.severity}
                </span>
              </td>
              <td className="p-2">{alert.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AlertHistoryTable;
