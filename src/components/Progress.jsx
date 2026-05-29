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

export default Progress;