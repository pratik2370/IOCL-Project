import GaugeComponent from "react-gauge-component";

function GaugeCard({ title, value, color }) {
  const data = [{ value }];

  return (
    <div className="bg-slate-900 rounded-2xl p-3 border border-slate-800">
      <h3 className="text-sm text-slate-400 mb-2">{title}</h3>
      <div className="h-48">
        <GaugeComponent
          type="semicircle"
          value={value}
          arc={{
            colorArray: ["#22c55e", "#eab308", "#ef4444"],
            subArcs: [{ limit: 50 }, { limit: 80 }, { limit: 100 }],
          }}
          pointer={{
            color: "#ffffff",
            length: 0.8,
            width: 12,
          }}
          labels={{
            valueLabel: {
              formatTextValue: (val) => `${val}%`,
              style: {
                fill: "#ffffff",
                fontSize: "32px",
              },
            },
          }}
        />
      </div>
    </div>
  );
}

export default GaugeCard;
