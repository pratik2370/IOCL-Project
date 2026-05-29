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

export default Navbar;