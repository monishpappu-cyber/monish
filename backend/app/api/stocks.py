import random
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/api/stocks", tags=["stocks"])

# Helper to generate historical price charts
def generate_history(base_price: float, days: int, variance: float) -> List[Dict[str, Any]]:
    result = []
    current = base_price
    now = datetime.utcnow()
    for i in range(days, 0, -1):
        date_str = (now - timedelta(days=i)).strftime("%Y-%m-%d")
        current = current + (random.random() - 0.48) * variance
        result.append({"time": date_str, "value": round(current, 2)})
    return result

# Mock database index feeds
MOCK_INDICES = [
    { "symbol": "NIFTY 50", "name": "NSE Nifty 50 Index", "value": 24385.60, "change": 182.35, "changePercent": 0.75, "history": [24200, 24220, 24190, 24250, 24300, 24280, 24385] },
    { "symbol": "SENSEX", "name": "BSE Sensex Index", "value": 80115.20, "change": 540.80, "changePercent": 0.68, "history": [79500, 79620, 79490, 79700, 79850, 79780, 80115] },
    { "symbol": "BANK NIFTY", "name": "Nifty Bank Index", "value": 50820.40, "change": 412.10, "changePercent": 0.82, "history": [50200, 50350, 50180, 50400, 50580, 50450, 50820] },
    { "symbol": "NIFTY IT", "name": "Nifty IT Index", "value": 39640.10, "change": 485.60, "changePercent": 1.24, "history": [39000, 39150, 39110, 39250, 39380, 39280, 39640] }
]

MOCK_STOCK_PROFILES = {
    "TCS": {
        "symbol": "TCS",
        "name": "Tata Consultancy Services Ltd",
        "price": 4120.50,
        "change": 50.80,
        "changePercent": 1.25,
        "volume": "1.02M",
        "marketCap": "₹15,12,400 Cr",
        "peRatio": 32.4,
        "outlook": "Positive",
        "aiScore": 82
    },
    "RELIANCE": {
        "symbol": "RELIANCE",
        "name": "Reliance Industries Ltd",
        "price": 2450.25,
        "change": -21.00,
        "changePercent": -0.85,
        "volume": "2.81M",
        "marketCap": "₹16,58,400 Cr",
        "peRatio": 26.8,
        "outlook": "Neutral",
        "aiScore": 59
    },
    "INFY": {
        "symbol": "INFY",
        "name": "Infosys Limited",
        "price": 1890.10,
        "change": 44.30,
        "changePercent": 2.40,
        "volume": "2.1M",
        "marketCap": "₹7,85,600 Cr",
        "peRatio": 25.4,
        "outlook": "Positive",
        "aiScore": 78
    }
}

@router.get("")
def get_all_stocks():
    return list(MOCK_STOCK_PROFILES.values())

@router.get("/indices")
def get_market_indices():
    return MOCK_INDICES

@router.get("/{symbol}")
def get_stock_profile(symbol: str):
    sym = symbol.upper()
    if sym in MOCK_STOCK_PROFILES:
        return MOCK_STOCK_PROFILES[sym]
    
    # Generate generic fallback on demand
    price = round(500 + random.random() * 1000, 2)
    change_pct = round((random.random() - 0.45) * 4, 2)
    change = round(price * (change_pct / 100), 2)
    
    return {
        "symbol": sym,
        "name": f"{sym} Enterprises Ltd",
        "price": price,
        "change": change,
        "changePercent": change_pct,
        "volume": "1.2M",
        "marketCap": "₹85,000 Cr",
        "peRatio": 22.5,
        "outlook": "Positive" if change_pct >= 0 else "Neutral",
        "aiScore": int(50 + random.random() * 40)
    }

@router.get("/{symbol}/history")
def get_stock_history(symbol: str, timeframe: str = "1M"):
    sym = symbol.upper()
    base_price = MOCK_STOCK_PROFILES[sym]["price"] if sym in MOCK_STOCK_PROFILES else 1000.0
    
    # Frame day counts
    days = 30
    if timeframe == "1D":
        # Hourly increments
        now = datetime.utcnow()
        return [{"time": (now - timedelta(hours=i)).strftime("%H:%M"), "value": round(base_price - (i * 2), 2)} for i in range(6, 0, -1)]
    elif timeframe == "1W":
        days = 7
    elif timeframe == "6M":
        days = 180

    return generate_history(base_price, days, 50.0 if timeframe == "6M" else 20.0)

@router.get("/{symbol}/technical")
def get_stock_technical(symbol: str):
    sym = symbol.upper()
    # Mock data structure matching technical matrix
    return {
        "rsi": 64.3 if sym == "TCS" else 48.2,
        "rsiStatus": "Momentum Support" if sym == "TCS" else "Neutral Zone",
        "macdLine": 12.4,
        "signalLine": 8.1,
        "macdStatus": "Bullish Crossover" if sym == "TCS" else "Bearish Convergence",
        "indicators": [
            { "name": "RSI (14)", "value": "64.3" if sym == "TCS" else "48.2", "status": "Bullish" if sym == "TCS" else "Neutral", "description": "RSI indicator bounds" },
            { "name": "MACD (12, 26)", "value": "12.4", "status": "Bullish" if sym == "TCS" else "Bearish", "description": "MACD indicator crossover metrics" }
        ]
    }

@router.get("/{symbol}/fundamentals")
def get_stock_fundamentals(symbol: str):
    sym = symbol.upper()
    score = 78 if sym == "TCS" else 72
    return {
        "score": score,
        "metrics": [
            { "name": "Revenue Growth (YoY)", "value": "11.2%" if sym == "TCS" else "9.5%", "score": 80, "description": "Top-line revenue progression" },
            { "name": "Return on Equity (ROE)", "value": "48.2%" if sym == "TCS" else "12.8%", "score": 98, "description": "Operating equity performance" }
        ]
    }

@router.get("/{symbol}/news")
def get_stock_news(symbol: str):
    sym = symbol.upper()
    return [
        { "id": "tx-1", "headline": f"{sym} Reports Multi-Million Digital Transition Deal", "source": "Bloomberg", "timestamp": "4h ago", "sentiment": "Positive", "sentimentScore": 0.84 },
        { "id": "tx-2", "headline": f"Technical Support Tested Near Moving Average for {sym}", "source": "Reuters", "timestamp": "12h ago", "sentiment": "Neutral", "sentimentScore": 0.10 }
    ]

@router.get("/{symbol}/prediction")
def get_stock_prediction(symbol: str):
    sym = symbol.upper()
    prob = 72 if sym == "TCS" else 54
    return {
        "probability_positive": prob,
        "probability_neutral": 100 - prob - 10,
        "probability_negative": 10,
        "outlook": "Positive" if prob > 60 else "Neutral"
    }

@router.get("/{symbol}/shap")
def get_stock_shap(symbol: str):
    sym = symbol.upper()
    if sym == "TCS":
        return [
            { "name": "14-Day RSI Momentum", "value": 85, "isPositive": True, "description": "RSI indicating strong upward momentum support" },
            { "name": "EMA-50 / EMA-200 Crossover", "value": 72, "isPositive": True, "description": "Golden Cross formation confirmed on daily timeframe" },
            { "name": "Historical Seasonality", "value": -38, "isPositive": False, "description": "Historically weaker performance in current quarter" }
        ]
    return [
        { "name": "EMA-200 Long-Term Support", "value": 45, "isPositive": True, "description": "Trading above 200 EMA remains positive base" },
        { "name": "Gross Refining Margin (GRM)", "value": -55, "isPositive": False, "description": "Weaker spreads act as minor negative drag" }
    ]

@router.get("/{symbol}/risk")
def get_stock_risk(symbol: str):
    sym = symbol.upper()
    beta = 0.72 if sym == "TCS" else 1.05
    rating = "Low" if beta < 0.8 else "Medium"
    return {
        "beta": beta,
        "stdDev": "12.4%" if sym == "TCS" else "18.2%",
        "varValue": "₹82.50 / day" if sym == "TCS" else "₹120.40 / day",
        "rating": rating,
        "factors": [
            "Geopolitical budget variations",
            "Exchange rate currency fluctuations"
        ]
    }
