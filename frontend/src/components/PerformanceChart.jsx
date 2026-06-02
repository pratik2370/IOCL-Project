import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { time: "10:00", cpu: 45, ram: 55, disk: 80 },
  { time: "10:05", cpu: 60, ram: 58, disk: 82 },
  { time: "10:10", cpu: 52, ram: 61, disk: 79 },
  { time: "10:15", cpu: 68, ram: 65, disk: 84 },
  { time: "10:20", cpu: 55, ram: 58, disk: 81 },
];

function PerformanceChart() {
  return (
    <div className="bg-slate-900 rounded-2xl p-3 min-h-35">
      <h2 className="text-xl font-bold mb-4">Server Performance</h2>

      <ResponsiveContainer width="100%" height={275}>
        <LineChart data={data}>
          <CartesianGrid stroke="#334155" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="cpu"
            stroke="#06b6d4"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="ram"
            stroke="#22c55e"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="disk"
            stroke="#facc15"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PerformanceChart;
