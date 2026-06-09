import { useEffect, useState } from "react";
import { getPrediction } from "../Services/api";

function MLPrediction() {
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
  loadPrediction();

  const interval = setInterval(() => {
    loadPrediction();
  }, 5000);

  return () => clearInterval(interval);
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

  const isHighRisk =
    prediction.serverRisk?.toUpperCase() === "HIGH";

  return (
    <section className="mt-6">
      <h1 className="text-4xl font-bold">ML Prediction</h1>

      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 mt-6">

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <p className="text-slate-400">Model Confidence</p>
            <h2 className="text-3xl font-bold text-red-400 mt-2">
              {prediction.serverConfidence}%
            </h2>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-5">
            <p className="text-slate-400">Server Risk Level</p>
            <h2 className="text-3xl font-bold text-yellow-400 mt-2">
              {prediction.serverRisk}
            </h2>
          </div>

        <div
          className={`rounded-xl p-5 border ${
            prediction.serverRisk === "HIGH" ||
            prediction.hddStatus !== "Healthy"
              ? "bg-yellow-500/10 border-yellow-500/30"
              : "bg-green-500/10 border-green-500/30"
            }`}
          >
          <p className="text-slate-400">System Status</p>

          <h2
            className={`text-3xl font-bold mt-2 ${
              prediction.serverRisk === "HIGH" ||
              prediction.hddStatus !== "Healthy"
                ? "text-yellow-400"
                : "text-green-400"
              }`}
            >
            {prediction.serverRisk === "HIGH" ||
            prediction.hddStatus !== "Healthy"
              ? "ATTENTION"
              : "NORMAL"}
          </h2>
        </div>

        </div>

        {/* Current Risk */}
        <div className="grid md:grid-cols-2 gap-4">

        <div
          className={`rounded-xl p-5 border ${
            prediction.serverRisk === "HIGH"
              ? "bg-yellow-500/10 border-yellow-500/30"
              : "bg-green-500/10 border-green-500/30"
            }`}
          >
          <p className="text-slate-400">Server Overload Risk</p>

          <h2
            className={`text-4xl font-bold mt-2 ${
              prediction.serverRisk === "HIGH"
              ? "text-yellow-400"
              : "text-green-400"
            }`}
          >
            {prediction.serverRisk}
          </h2>

          <p className="text-slate-500 mt-2">
            Confidence: {prediction.serverConfidence}%
          </p>
        </div>

        <div
          className={`rounded-xl p-5 border ${
            prediction.hddStatus === "Healthy"
              ? "bg-green-500/10 border-green-500/30"
              : "bg-red-500/10 border-red-500/30"
            }`}
          >
          <p className="text-slate-400">
            Hard Disk Failure Risk
          </p>

          <h2
            className={`text-4xl font-bold mt-2 ${
              prediction.hddStatus === "Healthy"
                ? "text-green-400"
                : "text-red-400"
              }`}
          >
            {prediction.hddStatus}
          </h2>

          <p className="text-slate-500 mt-2">
            {prediction.hddPrediction === 1
              ? "Failure Risk Detected"
              : "No Failure Indicators"}
          </p>
        </div>

      </div>

        {/* Model Used */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold">AI Models Used</h3>

          <div className="mt-3 space-y-2">

            <p className="text-cyan-400">
              Model 1: Isolation Forest + XGBoost 
            </p>

            <p className="text-yellow-400">
              Model 2: XGBoost Regressor + LSTM Ensemble (Resource Forecasting)
            </p>

            <p className="text-green-400">
              Model 3: Isolation Forest + XGBoost (HDD Failure Prediction)
            </p>

          </div>
        </div>

        {/* Reasons */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold">
            Why was this prediction generated?
          </h3>

          <ul className="list-disc list-inside text-slate-400 mt-3 space-y-2">
            {prediction.reasons?.map((reason, index) => (
              <li key={index}>{reason}</li>
            ))}
          </ul>
        </div>

        {/* Recommendation */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold">
            Recommended Action
          </h3>

          <div className="bg-slate-800 rounded-xl p-5 mt-3">
            <p className="text-slate-300">
              {prediction.recommendation}
            </p>
          </div>
        </div>

        {/* Model 2 Forecast */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">
            Predicted Resource Usage
          </h3>

          <div className="grid md:grid-cols-3 gap-4">

            <div className="bg-slate-800 rounded-xl p-4">
              <p className="text-slate-400">Predicted CPU Load</p>
              <h3 className="text-cyan-400 text-2xl font-bold">
                {prediction.predictedCPU?.toFixed(1)}%
              </h3>
            </div>

            <div className="bg-slate-800 rounded-xl p-4">
              <p className="text-slate-400">Predicted RAM Load</p>
              <h3 className="text-yellow-400 text-2xl font-bold">
                {prediction.predictedRAM?.toFixed(1)}%
              </h3>
            </div>

            <div className="bg-slate-800 rounded-xl p-4">
              <p className="text-slate-400">Predicted Storage Load</p>
              <h3 className="text-blue-400 text-2xl font-bold">
                {prediction.predictedStorage?.toFixed(1)}%
              </h3>
            </div>

          </div>
        </div>

        {/* Summary */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">
            AI Assessment Summary
          </h3>

          <div className="grid md:grid-cols-3 gap-4">

            <div className="bg-slate-800 rounded-xl p-4">
              <p className="text-slate-400">Server Risk</p>

              <h3
                className={`text-2xl font-bold ${
                  prediction.serverRisk === "HIGH"
                    ? "text-yellow-400"
                    : "text-green-400"
                }`}
              >
                {prediction.serverRisk}
              </h3>
            </div>

            <div className="bg-slate-800 rounded-xl p-4">
              <p className="text-slate-400">HDD Health</p>

              <h3
                className={`text-2xl font-bold ${
                  prediction.hddStatus === "Healthy"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {prediction.hddStatus}
              </h3>
            </div>

             <div className="bg-slate-800 rounded-xl p-4">
              <p className="text-slate-400">Confidence</p>

              <h3 className="text-cyan-400 text-2xl font-bold">
                {prediction.serverConfidence}%
              </h3>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default MLPrediction;