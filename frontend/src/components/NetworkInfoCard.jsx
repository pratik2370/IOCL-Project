function NetworkInfoCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg">
      <h3 className="text-lg font-semibold mb-4">
        🌐 Network Information
      </h3>

      <div className="space-y-4">
        <div className="bg-slate-800 p-3 rounded-xl">
          <p className="text-slate-400 text-sm">
            Network A
          </p>

          <p className="text-cyan-400 font-mono text-lg">
            192.168.1.10
          </p>

          <p className="text-green-400 text-sm">
            ● Online
          </p>
        </div>

        <div className="bg-slate-800 p-3 rounded-xl">
          <p className="text-slate-400 text-sm">
            Network B
          </p>

          <p className="text-cyan-400 font-mono text-lg">
            10.10.10.20
          </p>

          <p className="text-green-400 text-sm">
            ● Online
          </p>
        </div>
      </div>
    </div>
  );
}

export default NetworkInfoCard;