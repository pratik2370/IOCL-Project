function HardDiskHealthCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Storage Health</h3>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span>Disk Health</span>
          <span className="text-green-400">98%</span>
        </div>

        <div className="flex justify-between">
          <span>SMART Status</span>
          <span className="text-green-400">OK</span>
        </div>

        <div className="flex justify-between">
          <span>RAID 5</span>
          <span className="text-green-400">Healthy</span>
        </div>

        <div className="flex justify-between">
          <span>BIOS</span>
          <span className="text-green-400">Normal</span>
        </div>
      </div>
    </div>
  );
}

export default HardDiskHealthCard;
