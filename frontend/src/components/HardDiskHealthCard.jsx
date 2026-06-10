function HardDiskHealthCard({
  diskHealth,
  prediction,
  anomalyScore,
  raidType,
}) {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Storage Health</h3>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span>Disk Health</span>
          <span className="text-green-400">{diskHealth}</span>
        </div>

        <div className="flex justify-between">
          <span>Prediction</span>
          <span>{prediction}</span>
        </div>

        <div className="flex justify-between">
          <span>Anomaly Score</span>
          <span>{anomalyScore?.toFixed(3)}</span>
        </div>

        <div className="flex justify-between">
          <span>RAID Type</span>
          <span>{raidType}</span>
        </div>
      </div>
    </div>
  );
}

export default HardDiskHealthCard;
