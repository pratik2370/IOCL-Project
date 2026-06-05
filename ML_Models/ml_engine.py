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
m2_cpu_xgb = joblib.load(os.path.join(m2, "M2_cpu_xgb.pkl"))
m2_memory_xgb = joblib.load(os.path.join(m2, "M2_memory_xgb.pkl"))
m2_disk_xgb = joblib.load(os.path.join(m2, "M2_disk_xgb.pkl"))
m2_scaler = joblib.load(os.path.join(m2, "M2_scaler.pkl"))
m2_lstm_scaler = joblib.load(os.path.join(m2, "M2_lstm_scaler.pkl"))
m2_features = joblib.load(os.path.join(m2, "M2_feature_columns.pkl"))
m2_seqLen = joblib.load(os.path.join(m2, "M2_sequence_length.pkl"))
m2_lstm = load_model(os.path.join(m2, "M2_lstm_model_patched.keras"))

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
    memory_history: list[float]
    disk_history: list[float]

class HDDRequest(BaseModel):

    Raw_Read_Error_Rate: float
    Start_Stop_Count: float
    Reallocated_Sector_Count: float
    Seek_Error_Rate: float
    Power_On_Hours: float
    Power_Cycle_Count: float
    Reported_Uncorrectable_Errors: float
    Command_Timeout: float
    Airflow_Temperature: float
    Current_Pending_Sector_Count: float
    UDMA_CRC_Error_Count: float
    
@ml.post("/predict/server-risk")
def predict_server_risk(data: ServerRiskRequest):

    df = pd.DataFrame([data.dict()])
    for feature in m1_features:
        if feature not in df.columns:
            df[feature] = 0

    df = df[m1_features]
    scaled = m1_scaler.transform(df)
    
    anomaly_score = m1_iso.decision_function(scaled)
    anomaly_score_scaled = (m1_score_scaler.transform(anomaly_score.reshape(-1,1)))
    df["anomaly_score"] = anomaly_score_scaled
    
    prediction = int(m1_xgb.predict(df)[0])
    return {
        "prediction": prediction,
        "status": "Anomaly" if prediction == 1 else "Normal",
        "anomaly_score": float(anomaly_score_scaled[0][0])
    } 

@ml.post("/predict/load-forecast")
def predict_load(data: ForecastRequest):

    if len(data.cpu_history) != m2_seqLen:
        raise HTTPException(
            status_code=400,
            detail=f"cpu_history must contain {m2_seqLen} values")

    if len(data.memory_history) != m2_seqLen:
        raise HTTPException(
            status_code=400,
            detail=f"memory_history must contain {m2_seqLen} values")

    if len(data.disk_history) != m2_seqLen:
        raise HTTPException(
            status_code=400,
            detail=f"disk_history must contain {m2_seqLen} values")

    history_df = pd.DataFrame({
        "cpu_usage":
        data.cpu_history,
        
        "memory_usage":
        data.memory_history,

        "disk_usage":
        data.disk_history})

    feature_row = {}

    for lag in range(1,11):

        feature_row[f'cpu_lag_{lag}'] = (data.cpu_history[-lag])
        feature_row[f'memory_lag_{lag}'] = (data.memory_history[-lag])
        feature_row[f'disk_lag_{lag}'] = (data.disk_history[-lag])

    feature_row["cpu_roll_mean"] = np.mean(data.cpu_history[-5:])
    feature_row["memory_roll_mean"] = np.mean(data.memory_history[-5:])
    feature_row["disk_roll_mean"] = np.mean(data.disk_history[-5:])

    feature_row["cpu_roll_std"] = np.std(data.cpu_history[-5:])
    feature_row["memory_roll_std"] = np.std(data.memory_history[-5:])
    feature_row["disk_roll_std"] = np.std(data.disk_history[-5:])

    xgb_df = pd.DataFrame([feature_row])
    xgb_df = xgb_df[m2_features]
    xgb_scaled = m2_scaler.transform(xgb_df)

    cpu_xgb_pred = float(m2_cpu_xgb.predict(xgb_scaled)[0])
    memory_xgb_pred = float(m2_memory_xgb.predict(xgb_scaled)[0])
    disk_xgb_pred = float(m2_disk_xgb.predict(xgb_scaled)[0])

    lstm_input = np.column_stack([
        data.cpu_history,
        data.memory_history,
        data.disk_history])

    lstm_input_scaled = (m2_lstm_scaler.transform(lstm_input))

    lstm_input_scaled = (
        lstm_input_scaled.reshape(
            1,
            m2_seqLen,
            3
        )
    )

    lstm_pred = m2_lstm.predict(lstm_input_scaled,verbose=0)
    lstm_pred = (m2_lstm_scaler.inverse_transform(lstm_pred))

    cpu_lstm_pred = float(lstm_pred[0][0])
    memory_lstm_pred = float(lstm_pred[0][1])
    disk_lstm_pred = float(lstm_pred[0][2])

    cpu_final = (cpu_xgb_pred + cpu_lstm_pred) / 2
    memory_final = (memory_xgb_pred + memory_lstm_pred) / 2
    disk_final = (disk_xgb_pred + disk_lstm_pred) / 2

    return {
        "cpu_forecast": {
            "xgboost":
            cpu_xgb_pred,
            "lstm":
            cpu_lstm_pred,
            "ensemble":
            cpu_final
        },
        
        "memory_forecast": {
            "xgboost":
            memory_xgb_pred,
            "lstm":
            memory_lstm_pred,
            "ensemble":
            memory_final
        },

        "storage_forecast": {
            "xgboost":
            disk_xgb_pred,
            "lstm":
            disk_lstm_pred,
            "ensemble":
            disk_final
        }
    }

@ml.post("/predict/hdd-failure")
def predict_hdd_failure(data: HDDRequest):

    df = pd.DataFrame([data.dict()])
    df = df[m3_features]
    scaled = m3_scaler.transform(df)

    anomaly_score = (m3_iso.decision_function(scaled))
    anomaly_score_scaled = (m3_score_scaler.transform(anomaly_score.reshape(-1,1)))
    df["anomaly_score"] = (anomaly_score_scaled)

    prediction = int(m3_xgb.predict(df)[0])
    
    return {
    "prediction": prediction,
    "status":
    "Failure Risk"
        
    if prediction == 1
    else "Healthy",

    "anomaly_score":
    float(anomaly_score_scaled[0][0])
}