# main.py
import os
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# API Keys & Config
OPENWEATHER_KEY = os.getenv("OPENWEATHER_KEY", "")
MARKET_API_KEY = os.getenv("MARKET_API_KEY", "")
MARKET_API_URL = os.getenv("MARKET_API_URL", "")
LLM_API_KEY = os.getenv("LLM_API_KEY", "")
LLM_PROVIDER = os.getenv("LLM_PROVIDER", "openai")

MODEL_PATH = os.getenv("MODEL_PATH", "model.pkl")
LABEL_PATH = os.getenv("LABEL_PATH", "label_encoder.pkl")

# ---------------------------
# Load ML Model
# ---------------------------
try:
    model = joblib.load(MODEL_PATH)
except Exception as e:
    raise RuntimeError(f"Failed to load ML model at {MODEL_PATH}: {e}")

# Optional label encoder
le = None
if os.path.exists(LABEL_PATH):
    try:
        le = joblib.load(LABEL_PATH)
    except Exception:
        le = None

# ---------------------------
# FastAPI App
# ---------------------------
app = FastAPI(title="AgroTech Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------
# Model Input Schema
# ---------------------------
class SoilParams(BaseModel):
    N: float
    P: float
    K: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float


# ======================================================
# 1) CROP PREDICTION
# ======================================================
@app.post("/api/predict")
def predict(params: SoilParams):
    try:
        x = np.array([
            params.N,
            params.P,
            params.K,
            params.temperature,
            params.humidity,
            params.ph,
            params.rainfall
        ]).reshape(1, -1)

        y_pred = model.predict(x)

        if le:
            crop = le.inverse_transform(y_pred)[0]
        else:
            crop = str(y_pred[0])

        proba = None
        if hasattr(model, "predict_proba"):
            probs = model.predict_proba(x)[0]
            classes = le.classes_.tolist() if le else [str(c) for c in model.classes_]
            proba = {cls: float(p) for cls, p in zip(classes, probs)}

        return {"recommended_crop": crop, "probabilities": proba}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {e}")


# ======================================================
# 2) WEATHER FORECAST
# ======================================================
@app.get("/api/weather")
def weather(city: str = None, lat: float = None, lon: float = None):

    if not OPENWEATHER_KEY:
        raise HTTPException(status_code=500, detail="OpenWeather API key missing.")

    base_url = "https://api.openweathermap.org/data/2.5/weather"
    params = {"appid": OPENWEATHER_KEY, "units": "metric"}

    if city:
        params["q"] = city
    elif lat is not None and lon is not None:
        params["lat"] = lat
        params["lon"] = lon
    else:
        raise HTTPException(status_code=400, detail="Provide 'city' or 'lat' & 'lon'.")

    res = requests.get(base_url, params=params, timeout=10)

    if res.status_code != 200:
        raise HTTPException(status_code=res.status_code, detail=res.text)

    return res.json()


# ======================================================
# 3) MARKET PRICES
# ======================================================
@app.get("/api/market-prices")
def market_prices():
    try:
        if MARKET_API_URL and MARKET_API_KEY:
            headers = {"Authorization": f"Bearer {MARKET_API_KEY}"}
            res = requests.get(MARKET_API_URL, headers=headers, timeout=10)
            res.raise_for_status()
            return res.json()

        return {
            "prices": [
                {"crop": "Rice", "price": 2500, "unit": "per quintal", "change_percent": 5.2},
                {"crop": "Wheat", "price": 2100, "unit": "per quintal", "change_percent": -2.1},
                {"crop": "Cotton", "price": 5800, "unit": "per quintal", "change_percent": 8.5},
                {"crop": "Soybeans", "price": 4200, "unit": "per quintal", "change_percent": 3.8}
            ]
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Market API failed: {e}")


# ======================================================
# 4) CHATBOT  (FIXED VERSION)
# ======================================================
# ======================================================
# 4) CHATBOT  (WORKING OPENAI VERSION)
# ======================================================
@app.post("/api/chat")
async def chat(request: Request):
    body = await request.json()
    user_msg = body.get("message", "").strip()

    if not user_msg:
        raise HTTPException(status_code=400, detail="Message is required.")

    # ---- OpenAI GPT MODE ----
    if LLM_API_KEY:
        try:
            from openai import OpenAI
            client = OpenAI(api_key=LLM_API_KEY)

            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "You are an expert Indian agricultural assistant. Give full detailed answers."},
                    {"role": "user", "content": user_msg}
                ]
            )

            reply = response.choices[0].message["content"]
            return {"reply": reply}

        except Exception as e:
            print("LLM Error:", e)

    # ---- FALLBACK (only when API fails) ----
    return {"reply": "AI mode is unavailable. Check your API key in the backend .env file."}


# ======================================================
# ROOT ROUTE
# ======================================================
@app.get("/")
def home():
    return {"message": "AgroTech Backend is running successfully!"}
