from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database.connection import engine
from .database import models

# Import routers
from .api import auth, stocks, portfolio, backtest, ai

# Initialize database schemas
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="NEXUS AI — Stock Market Intelligence API",
    description="Backend quantitative indicators, ML predictors, and paper trading services.",
    version="1.0.0"
)

# Configure CORS for Next.js frontend (default port 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth.router)
app.include_router(stocks.router)
app.include_router(portfolio.router)
app.include_router(backtest.router)
app.include_router(ai.router)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "system": "NEXUS AI Decision Platform",
        "database": "connected",
        "version": "1.0.0"
    }
