import { useEffect, useState } from "react";
import { getPrediction } from "../Services/api";

function MLPrediction() {
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    loadPrediction();
  }, []);

  const loadPrediction = async () => {
    try {
      const data = await getPrediction();
      setPrediction(data);
    } catch (error) {
      console.error("Prediction Error:", error);
    }
  };

  if (!prediction) {
    return (
      <section className="mt-6">
        <h1 className="text-4xl font-bold">ML Prediction</h1>
        <p className="text-slate-400 mt-2">Loading prediction...</p>
      </section>
    );
  }

  return (
    <section className="mt-6">
      <h1 className="text-4xl font-bold">ML Prediction</h1>

      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-5">
            <p className="text-slate-400">Server Risk</p>
            <h2 className="text-4xl font-bold text-yellow-400 mt-2">
              {prediction.serverRisk}
            </h2>
            <p className="text-slate-500 mt-2">
              Confidence: {prediction.serverConfidence}%
            </p>
          </div>

          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <p className="text-slate-400">Voltage Risk</p>
            <h2 className="text-4xl font-bold text-red-400 mt-2">
              {prediction.voltageRisk}
            </h2>
            <p className="text-slate-500 mt-2">
              Confidence: {prediction.voltageConfidence}%
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-semibold">Model Used</h3>
          <p className="text-cyan-400 mt-2">{prediction.modelUsed}</p>
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-semibold">Reasons</h3>

          <ul className="list-disc list-inside text-slate-400 mt-3 space-y-2">
            {prediction.reasons.map((reason, index) => (
              <li key={index}>{reason}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-semibold">Recommendation</h3>

          <p className="text-slate-400 mt-3">{prediction.recommendation}</p>
        </div>
      </div>
    </section>
  );
}

export default MLPrediction;
