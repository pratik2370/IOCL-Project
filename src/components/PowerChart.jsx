import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { time: "10:00", voltage: 229 },
  { time: "10:05", voltage: 232 },
  { time: "10:10", voltage: 237 },
  { time: "10:15", voltage: 241 },
  { time: "10:20", voltage: 246 },
  { time: "10:25", voltage: 252 },
];

function PowerChart() {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer>
        <AreaChart data={data}>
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
          <Area
            type="monotone"
            dataKey="voltage"
            stroke="#facc15"
            fill="#facc15"
            fillOpacity={0.2}
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PowerChart;