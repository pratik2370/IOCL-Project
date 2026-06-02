function StatCard({ title, value, status, color }) {
  const styles = {
    green: "text-green-400 bg-green-500/10 border-green-500/30",
    yellow: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
    red: "text-red-400 bg-red-500/10 border-red-500/30",
    cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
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

export default StatCard;