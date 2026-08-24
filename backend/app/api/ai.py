from typing import List, Optional, Dict, Any
from pydantic import BaseModel
from fastapi import APIRouter

router = APIRouter(prefix="/api/ai", tags=["ai"])

class ChatMessage(BaseModel):
    sender: str # user or ai
    text: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage]
    context_symbol: Optional[str] = None

@router.post("/chat")
def run_chat(payload: ChatRequest):
    msg = payload.message.strip()
    lower_msg = msg.lower()
    symbol = payload.context_symbol.upper() if payload.context_symbol else "TCS"
    
    # Simple Intent Classifier
    is_recommendation = any(k in lower_msg for k in ["buy", "sell", "should i buy", "recommend", "invest"])
    is_momentum = any(k in lower_msg for k in ["why", "moving", "momentum", "rally"])
    is_compare = any(k in lower_msg for k in ["compare", "versus", "vs"])
    is_risk = any(k in lower_msg for k in ["risk", "danger", "beta", "var"])
    is_education = any(k in lower_msg for k in ["explain rsi", "what is macd", "learn rsi"])

    ai_text = ""
    citations = []

    # Import profiles inside function to prevent circular imports
    from .stocks import MOCK_STOCK_PROFILES
    stock_info = MOCK_STOCK_PROFILES.get(symbol, {"name": f"{symbol} Ltd", "price": 1000.0, "changePercent": 0.0})

    if is_recommendation:
        ai_text = (
            f"Under regulatory directives and standard educational compliance models, I cannot provide direct buy or sell recommendations. "
            f"Asset allocations must align with personal risk tolerances.\n\n"
            f"From an indicator perspective, our XGBoost classifier estimates a "
            f"{'72%' if symbol == 'TCS' else '54%'} probability of positive returns for {symbol} ({stock_info['name']}) "
            f"over the next 10 trading sessions. Momentum slopes remain strong, but valuation multiples are at a moderate premium."
        )
        citations = ["XGBoost Trend Classifier v1.2", "Nifty IT Index Tickers Feed"]
        
    elif is_momentum:
        ai_text = (
            f"{symbol} ({stock_info['name']}) is currently trading at ₹{stock_info['price']} ({stock_info['changePercent']}% today).\n\n"
            f"The primary momentum factors are:\n"
            f"1. EMA Golden Cross crossover confirmed on daily timeframe.\n"
            f"2. Fine-tuned FinBERT sentiment tags register +0.63 positive news bias over a rolling 48-hour window."
        )
        citations = [f"{symbol} 48H News Sentiment Feed", "Moving Averages Crossover Index"]
        
    elif is_compare:
        ai_text = (
            f"Side-by-side comparison of TCS and INFY:\n\n"
            f"• Valuation: TCS trades at P/E 32.4 vs INFY at P/E 25.4.\n"
            f"• Return on Equity: TCS ROE is 48.2% vs INFY at 28.5%.\n"
            f"• AI score: TCS registers 82/100 (Outlook: Positive) vs INFY at 78/100.\n\n"
            f"TCS presents stronger ROE efficiency and lower systematic risk (Beta: 0.72) than INFY."
        )
        citations = ["Balance Sheet Summary Index", "Nifty IT Sector Indicators"]
        
    elif is_risk:
        beta = 0.72 if symbol == "TCS" else 1.05
        rating = "Low" if beta < 0.8 else "Medium"
        ai_text = (
            f"Risk analysis for {symbol} evaluates a Systematic Volatility (Beta) of {beta}, giving it a {rating} Risk rating.\n\n"
            f"Key risk channels identified by our document classifiers include:\n"
            f"1. Geopolitical capital budget constraints in North American segments.\n"
            f"2. Exposure to exchange rate fluctuations between USD and INR."
        )
        citations = [f"{symbol} Filings Parser Index", "Systematic Volatility Estimator"]
        
    elif is_education:
        ai_text = (
            "The Relative Strength Index (RSI) is a standard momentum oscillator bounded between 0 and 100.\n\n"
            "• Oversold boundaries (<30) indicate potential undervaluation or rebound opportunities.\n"
            "• Overbought boundaries (>70) indicate potential overvaluation or consolidation pullbacks.\n\n"
            "Our ML classifiers evaluate RSI as a continuous variable combined with volume trends to identify momentum breakouts."
        )
        citations = ["Financial Indicators Handbook", "NEXUS Quantitative Library"]
        
    else:
        ai_text = (
            f"I am active in the {symbol} workspace. I can compare assets (TCS vs INFY), explain indicator formulas, "
            f"break down balance sheet metrics, or fetch FinBERT sentiment trends. "
            f"How should we focus our research next?"
        )
        citations = ["NEXUS Context Router"]

    return {
        "text": ai_text,
        "citations": citations
    }
