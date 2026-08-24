from pydantic import BaseModel
from datetime import datetime
from typing import List

class OrderRequest(BaseModel):
    symbol: str = "TCS"
    qty: int = 10
    price: float
    transaction_type: str = "BUY" # BUY or SELL

class OrderResponse(BaseModel):
    id: str
    symbol: str
    qty: int
    price: float
    transaction_type: str
    timestamp: datetime

    class Config:
        from_attributes = True

class HoldingResponse(BaseModel):
    symbol: str
    qty: int
    avg_buy_price: float

    class Config:
        from_attributes = True

class PortfolioResponse(BaseModel):
    cash_balance: float
    holdings: List[HoldingResponse]
    current_value: float
    total_valuation: float

    class Config:
        from_attributes = True
