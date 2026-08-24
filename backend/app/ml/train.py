import numpy as np
import pandas as pd
from sklearn.model_selection import TimeSeriesSplit
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score
import xgboost as xgb
import shap
import pickle
import os

def generate_mock_financial_data(days: int = 1250) -> pd.DataFrame:
    """Generates 5 years of daily stock prices with some momentum patterns."""
    np.random.seed(42)
    dates = pd.date_range(end=pd.Timestamp.utcnow().date(), periods=days, freq="B")
    
    # Simulating stock price random walk with drift
    price = 3000.0
    prices = []
    sentiment_history = []
    
    for _ in range(days):
        # random returns with a positive drift and periodic waves
        daily_ret = np.random.normal(0.0003, 0.015)
        price = price * (1 + daily_ret)
        prices.append(price)
        
        # Simulating FinBERT sentiment tags (-1 to +1) correlated with price
        sentiment = (daily_ret * 15.0) + np.random.normal(0.0, 0.3)
        sentiment = max(-1.0, min(1.0, sentiment))
        sentiment_history.append(sentiment)
        
    df = pd.DataFrame(index=dates)
    df["close"] = prices
    df["sentiment"] = sentiment_history
    df["volume"] = np.random.poisson(100000, size=days) * price * 0.05
    return df

def calculate_technical_indicators(df: pd.DataFrame) -> pd.DataFrame:
    """Calculates EMA, SMA, Volatility, and RSI indicators."""
    df = df.copy()
    
    # 1. Moving Averages
    df["sma_50"] = df["close"].rolling(window=50).mean()
    df["ema_200"] = df["close"].ewm(span=200, adjust=False).mean()
    
    # 2. Moving Average Crossover Feature
    df["ma_crossover"] = df["sma_50"] - df["ema_200"]
    
    # 3. Rolling Volatility
    df["volatility_20"] = df["close"].pct_change().rolling(window=20).std()
    
    # 4. Relative Strength Index (RSI)
    delta = df["close"].diff()
    gain = (delta.where(delta > 0, 0)).rolling(window=14).mean()
    loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean()
    rs = gain / (loss + 1e-9)
    df["rsi_14"] = 100 - (100 / (1 + rs))
    
    return df.dropna()

def prepare_ml_features_and_targets(df: pd.DataFrame, forward_window: int = 10) -> tuple:
    """Creates features arrays and labels based on forward returns."""
    df = df.copy()
    
    # Features List
    feature_cols = ["ma_crossover", "volatility_20", "rsi_14", "sentiment", "volume"]
    X = df[feature_cols].copy()
    
    # Target: 1 if close price 10 days ahead is greater than current close, else 0
    df["forward_return"] = df["close"].shift(-forward_window) - df["close"]
    y = (df["forward_return"] > 0).astype(int)
    
    # Drop rows that don't have forward targets due to shifting
    X = X.iloc[:-forward_window]
    y = y.iloc[:-forward_window]
    
    return X, y

def train_and_evaluate_pipeline():
    print("[ML] Starting Academic Training Pipeline...")
    df = generate_mock_financial_data()
    df_features = calculate_technical_indicators(df)
    X, y = prepare_ml_features_and_targets(df_features)
    
    # Chronological Time-Series Split (80% train, 20% test)
    split_idx = int(len(X) * 0.8)
    X_train, X_test = X.iloc[:split_idx], X.iloc[split_idx:]
    y_train, y_test = y.iloc[:split_idx], y.iloc[split_idx:]
    
    print(f"[ML] Training samples: {len(X_train)} | Testing samples: {len(X_test)}")
    
    # 1. Logistic Regression
    lr = LogisticRegression()
    lr.fit(X_train, y_train)
    y_pred_lr = lr.predict(X_test)
    
    # 2. Random Forest
    rf = RandomForestClassifier(n_estimators=100, random_state=42)
    rf.fit(X_train, y_train)
    y_pred_rf = rf.predict(X_test)
    
    # 3. XGBoost
    xgb_model = xgb.XGBClassifier(n_estimators=100, learning_rate=0.05, random_state=42)
    xgb_model.fit(X_train, y_train)
    y_pred_xgb = xgb_model.predict(X_test)
    y_prob_xgb = xgb_model.predict_proba(X_test)[:, 1]
    
    # Print metrics comparisons
    models_metrics = {
        "Logistic Regression": {
            "Accuracy": accuracy_score(y_test, y_pred_lr),
            "Precision": precision_score(y_test, y_pred_lr),
            "Recall": recall_score(y_test, y_pred_lr),
            "F1": f1_score(y_test, y_pred_lr)
        },
        "Random Forest": {
            "Accuracy": accuracy_score(y_test, y_pred_rf),
            "Precision": precision_score(y_test, y_pred_rf),
            "Recall": recall_score(y_test, y_pred_rf),
            "F1": f1_score(y_test, y_pred_rf)
        },
        "XGBoost": {
            "Accuracy": accuracy_score(y_test, y_pred_xgb),
            "Precision": precision_score(y_test, y_pred_xgb),
            "Recall": recall_score(y_test, y_pred_xgb),
            "F1": f1_score(y_test, y_pred_xgb)
        }
    }
    
    for name, m in models_metrics.items():
        print(f"\n[ML] {name} results:")
        print(f"  Accuracy  : {m['Accuracy'] * 100:.2f}%")
        print(f"  Precision : {m['Precision'] * 100:.2f}%")
        print(f"  Recall    : {m['Recall'] * 100:.2f}%")
        print(f"  F1 Score  : {m['F1'] * 100:.2f}%")

    # SHAP Explainer on XGBoost
    print("\n[ML] Computing SHAP Explanation matrices...")
    explainer = shap.Explainer(xgb_model, X_train)
    shap_values = explainer(X_test)
    
    # Calculate average absolute SHAP values for feature importance
    mean_shap = np.abs(shap_values.values).mean(axis=0)
    shap_importance = dict(zip(X.columns, mean_shap))
    print("[ML] SHAP Importance values:")
    for feat, imp in shap_importance.items():
        print(f"  {feat}: {imp:.4f}")
        
    # Save the best model (XGBoost) and SHAP explainers to disk
    os.makedirs("./models", exist_ok=True)
    with open("./models/xgb_stock_classifier.pkl", "wb") as f:
        pickle.dump(xgb_model, f)
    with open("./models/shap_importance.pkl", "wb") as f:
        pickle.dump(shap_importance, f)
        
    print("[ML] Model artifacts successfully saved to ./models/")

if __name__ == "__main__":
    train_and_evaluate_pipeline()
