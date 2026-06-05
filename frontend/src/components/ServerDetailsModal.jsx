function ServerDetailsModal({ server, onClose }) {
  if (!server) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-6 w-200 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-white">
              {server.serverName}
            </h2>
            <p className="text-cyan-400 mt-1">{server.ip}</p>
          </div>

          <button
            onClick={onClose}
            className="text-red-400 text-2xl hover:text-red-500"
          >
            ✕
          </button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800 p-4 rounded-xl">
            <p className="text-slate-400">CPU Usage</p>
            <p className="text-2xl font-bold">{server.cpu}%</p>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl">
            <p className="text-slate-400">RAM Usage</p>
            <p className="text-2xl font-bold">{server.ram}%</p>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl">
            <p className="text-slate-400">Disk Usage</p>
            <p className="text-2xl font-bold">{server.diskUsage}%</p>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl">
            <p className="text-slate-400">Status</p>
            <p
              className={`text-2xl font-bold ${
                server.alert ? "text-red-400" : "text-green-400"
              }`}
            >
              {server.status}
            </p>
          </div>
        </div>

        {/* Prediction */}
        <div className="border-t border-slate-700 mt-6 pt-5">
          <h3 className="text-xl font-semibold mb-2">AI Prediction</h3>

          <p className="text-yellow-400">{server.prediction}</p>
        </div>

        {/* System Details */}
        <div className="border-t border-slate-700 mt-6 pt-5">
          <h3 className="text-xl font-semibold mb-4">System Information</h3>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800 p-3 rounded-lg">Disk Health: 98%</div>

            <div className="bg-slate-800 p-3 rounded-lg">
              RAID 5 Status: Healthy
            </div>

            <div className="bg-slate-800 p-3 rounded-lg">
              BIOS Status: Normal
            </div>

            <div className="bg-slate-800 p-3 rounded-lg">Temperature: 42°C</div>

            <div className="bg-slate-800 p-3 rounded-lg">
              Network A: 192.168.1.10
            </div>

            <div className="bg-slate-800 p-3 rounded-lg">
              Network B: 10.10.10.20
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServerDetailsModal;
