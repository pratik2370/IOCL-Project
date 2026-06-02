function ServerDetailsModal({ server, onClose }) {
  if (!server) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 w-[500px]">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold">{server.id}</h2>

          <button onClick={onClose} className="text-red-400 text-xl">
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <p>CPU Usage: {server.cpu}%</p>
          <p>RAM Usage: {server.ram}%</p>
          <p>Network Load: {server.net}%</p>

          <hr className="border-slate-700" />

          <p>Disk Health: 98%</p>
          <p>RAID 5 Status: Healthy</p>
          <p>BIOS Status: Normal</p>

          <hr className="border-slate-700" />

          <p>Network A: 192.168.1.10</p>
          <p>Network B: 10.10.10.20</p>
        </div>
      </div>
    </div>
  );
}

export default ServerDetailsModal;
