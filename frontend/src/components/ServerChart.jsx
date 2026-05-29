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
  { time: "10:00", cpu: 42, ram: 48, network: 35 },
  { time: "10:05", cpu: 50, ram: 56, network: 44 },
  { time: "10:10", cpu: 61, ram: 65, network: 53 },
  { time: "10:15", cpu: 72, ram: 75, network: 60 },
  { time: "10:20", cpu: 78, ram: 84, network: 62 },
  { time: "10:25", cpu: 88, ram: 89, network: 75 },
];

function ServerChart() {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="time" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "12px",
              color: "#ffffff",
            }}
          />
          <Line type="monotone" dataKey="cpu" stroke="#22d3ee" strokeWidth={3} />
          <Line type="monotone" dataKey="ram" stroke="#facc15" strokeWidth={3} />
          <Line type="monotone" dataKey="network" stroke="#4ade80" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ServerChart;