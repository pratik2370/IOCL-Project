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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <p className="text-slate-400">Crash Probability</p>
            <h2 className="text-3xl font-bold text-red-400 mt-2">78%</h2>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-5">
            <p className="text-slate-400">RAM Overflow Risk</p>
            <h2 className="text-3xl font-bold text-yellow-400 mt-2">62%</h2>
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <p className="text-slate-400">System Stability</p>
            <h2 className="text-3xl font-bold text-green-400 mt-2">94%</h2>
          </div>
        </div>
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
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4">
              Predicted Metrics (Next 10 Minutes)
            </h3>

            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-400">CPU</p>
                <h3 className="text-cyan-400 text-2xl font-bold">71%</h3>
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-400">RAM</p>
                <h3 className="text-yellow-400 text-2xl font-bold">69%</h3>
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-400">Network</p>
                <h3 className="text-green-400 text-2xl font-bold">52%</h3>
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-400">Disk</p>
                <h3 className="text-blue-400 text-2xl font-bold">63%</h3>
              </div>
            </div>
          </div>

          <p className="text-slate-400 mt-3">{prediction.recommendation}</p>
        </div>
      </div>
    </section>
  );
}

export default MLPrediction;
