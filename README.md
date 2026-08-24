# NEXUS — AI Stock Market Intelligence Platform

NEXUS is an AI-powered stock market research, decision-support, and paper trading workspace designed as a premium Bloomberg-style application.

---

## 1. Directory Structure

```
nexus/
├── frontend/             # Next.js React frontend application
│   ├── src/app/          # Core pages: landing, dashboard, trading, ai, comparison
│   ├── src/components/   # Theme, commands palette, navbar, presentation widgets
│   └── src/hooks/        # Asynchronous hooks synchronizing portfolio database values
└── backend/              # Python FastAPI backend server
    ├── app/
    │   ├── api/          # Route controller endpoints (auth, stocks, backtest, chat)
    │   ├── database/     # SQLAlchemy SQLite configuration and schema models
    │   ├── ml/           # XGBoost and SHAP academic classifier pipeline training
    │   ├── schemas/      # Pydantic validation structures
    │   └── utils/        # JWT cryptographies and token helpers
    └── venv/             # Python virtual environment
```

---

## 2. Launch Instructions

### Part A: FastAPI Backend
1. Open a terminal in `nexus/backend`.
2. Activate the virtual environment:
   ```powershell
   # Windows PowerShell:
   .\venv\Scripts\Activate.ps1
   ```
3. Run the FastAPI development server using Uvicorn:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   *The API will be available at `http://127.0.0.1:8000` with interactive docs accessible at `/docs`.*

### Part B: Next.js Frontend
1. Open a terminal in `nexus/frontend`.
2. Start the local developer server:
   ```bash
   npm run dev
   ```
   *The client web application will load at `http://localhost:3000`.*

---

## 3. Machine Learning Training Pipeline

To re-run the comparative model classifier training and refresh the model metrics charts:
1. Activate the python virtual environment in `nexus/backend`.
2. Execute the training pipeline:
   ```bash
   python -m app.ml.train
   ```
   *This loads 5 years of daily records, calculates technical and sentiment vectors, trains Logistic Regression, Random Forest, and XGBoost classifiers, outputs SHAP values, and dumps parameters to `models/`.*
