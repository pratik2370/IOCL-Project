from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd
import numpy as np
from tensorflow.keras.models import load_model
import os

ml = FastAPI(
    title="Industrial Monitoring API",
    version="1.0"
)
@ml.get("/")
def home():
    return {"message": "API Running"}

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
m1 = os.path.join(BASE_DIR, "Model 1")
m2 = os.path.join(BASE_DIR, "Model 2")
m3 = os.path.join(BASE_DIR, "Model 3")

m1_features = joblib.load(os.path.join(m1, 'M1_feature_columns.pkl')) 
print("M1 Features:", m1_features)
m1_scaler = joblib.load(os.path.join(m1, 'M1_standard_scaler.pkl'))
m1_iso = joblib.load(os.path.join(m1, 'M1_iso_model.pkl'))
m1_score_scaler = joblib.load(os.path.join(m1, 'M1_score_scaler.pkl'))
m1_xgb = joblib.load(os.path.join(m1, 'M1_xgboost_model.pkl'))

m2_features = joblib.load(os.path.join(m2, 'M2_feature_columns.pkl'))
m2_xgbReg = joblib.load(os.path.join(m2, 'M2_xgb_regressor_model.pkl')) 
m2_seqLen = joblib.load(os.path.join(m2, 'M2_sequence_length.pkl'))
m2_scaler = joblib.load(os.path.join(m2, 'M2_scaler.pkl'))
m2_lstm = load_model(os.path.join(m2, 'M2_lstm_model.keras')) 

m3_features = joblib.load(os.path.join(m3, 'M3_feature_columns.pkl')) 
m3_scaler = joblib.load(os.path.join(m3, 'M3_standard_scaler.pkl'))
m3_iso = joblib.load(os.path.join(m3, 'M3_iso_model.pkl'))
m3_score_scaler = joblib.load(os.path.join(m3, 'M3_score_scaler.pkl'))
m3_xgb = joblib.load(os.path.join(m3, 'M3_xgboost_model.pkl'))



class ServerRiskRequest(BaseModel):
    CPU_Usage: float
    Memory_Usage: float
    Disk_IO: float
    Network_IO: float

    CPU_Memory: float
    CPU_Disk: float
    System_Load: float

    Workload_Type_Backup: int
    Workload_Type_Crypto_Mining: int
    Workload_Type_Database_Query: int
    Workload_Type_Video_Streaming: int
    Workload_Type_Web_Service: int

class ForecastRequest(BaseModel):
  cpu_history: list[float]

class GridRequest(BaseModel):

  tau1: float
  tau2: float
  tau3: float
  tau4: float

  p1: float
  p2: float
  p3: float
  p4: float

  g1: float
  g2: float
  g3: float
  g4: float

@ml.post("/predict/server-risk")
def predict_server_risk(data: ServerRiskRequest):

    df = pd.DataFrame([data.dict()])

    for feature in m1_features:
        if feature not in df.columns:
            df[feature] = 0

    df = df[m1_features]

    scaled = m1_scaler.transform(df)

    anomaly_score = m1_iso.decision_function(scaled)

    anomaly_score_scaled = (
        m1_score_scaler.transform(
            anomaly_score.reshape(-1,1)
        )
    )

    df["anomaly_score"] = anomaly_score_scaled

    prediction = int(m1_xgb.predict(df)[0])

    return {
        "prediction": prediction,
        "status": "Anomaly" if prediction == 1 else "Normal",
        "anomaly_score": float(anomaly_score_scaled[0][0])
    } 

@ml.post("/predict/load-forecast")
def predict_load(data: ForecastRequest):

    history = np.array(
        data.cpu_history
    )

    if len(history) != m2_seqLen:

        raise HTTPException(
            status_code=400,
            detail=f"cpu_history must contain {m2_seqLen} values"
      )

    # XGBOOST

    xgb_pred = float(
        m2_xgbReg.predict(
            history.reshape(1,-1)
        )[0]
    )

    # LSTM

    scaled = m2_scaler.transform(
        history.reshape(-1,1)
    )

    lstm_input = scaled.reshape(
        1,
        m2_seqLen,
        1
    )

    lstm_pred = m2_lstm.predict(
        lstm_input,
        verbose=0
    )

    lstm_pred = (
        m2_scaler.inverse_transform(
            lstm_pred
        )[0][0]
    )

    ensemble = (
        xgb_pred + lstm_pred
    ) / 2

    return {

        "xgboost_prediction":
        xgb_pred,

        "lstm_prediction":
        float(lstm_pred),

        "ensemble_prediction":
        float(ensemble)

    }

@ml.post("/predict/grid-stability")
def predict_grid(data: GridRequest):

    df = pd.DataFrame([data.dict()])
    df = df[m3_features]
    scaled = m3_scaler.transform(
        df
    )

    anomaly_score = (
        m3_iso.decision_function(
            scaled
        )
    )

    anomaly_score_scaled = (
        m3_score_scaler.transform(
            anomaly_score.reshape(-1,1)
        )
    )

    df["anomaly_score"] = (
        anomaly_score_scaled
    )

    prediction = int(
        m3_xgb.predict(df)[0]
    )

    return {

        "prediction":
        prediction,

        "status":
        "Unstable"
        if prediction == 1
        else "Stable",

        "anomaly_score":
        float(anomaly_score_scaled[0][0])

    }
