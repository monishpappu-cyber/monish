"use client";

import React from "react";
import { Sparkles, Brain, Cpu, Database, ShieldAlert, ArrowRight } from "lucide-react";

export default function AboutNexus() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Title Block */}
        <div className="border-b border-slate-900 pb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            NEXUS Academic Documentation
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Methodology & System Architecture</h1>
          <p className="text-sm text-slate-400 mt-1">
            Technical handbook detailing quantitative models, NLP parsing layers, and backtest logics.
          </p>
        </div>

        {/* SECTION 1: PRODUCT CONCEPT */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm" />
            <span>Product Concept</span>
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            NEXUS is an AI-powered stock market research and decision-support platform designed for academic evaluation. Rather than pretending to guarantee trading profits or make exact price forecasts, the system aggregates technical factors, corporate financials, and news sentiment, using explainable machine learning models to estimate outcome probabilities.
          </p>
        </section>

        {/* SECTION 2: AI PIPELINE (RAG) */}
        <section className="space-y-4">
          <h2 className="text-base font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm" />
            <span>AI Chatbot & RAG Architecture</span>
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            The NEXUS AI Assistant uses a Retrieval-Augmented Generation (RAG) pipeline to construct context-grounded responses, avoiding LLM hallucinations:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase">1. Intent Detection</span>
              <p className="text-[9px] text-slate-500 leading-relaxed">
                The NLP parsing layer extracts active assets (e.g. TCS) and queries (e.g. RSI technical parameters).
              </p>
            </div>
            <div className="p-4 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase">2. Vector Search</span>
              <p className="text-[9px] text-slate-500 leading-relaxed">
                The database retrieves associated P/E metrics, moving averages, and fine-tuned FinBERT headlines.
              </p>
            </div>
            <div className="p-4 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase">3. Prompt Generation</span>
              <p className="text-[9px] text-slate-500 leading-relaxed">
                A structured prompt binds historical data with compliance rules, preventing speculative advice.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: ML CLASSIFIER */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm" />
            <span>XGBoost Probability Forecasting</span>
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            The predictive model classifier targets: <strong>"Probability of positive return over the next 10 trading sessions"</strong>. Rather than regressing precise values, training is framed as a binary classification tasks. SHAP values are extracted on-the-fly to calculate the mathematical contribution of indicators to the probability output, providing full pipeline explainability.
          </p>
        </section>

        {/* SECTION 4: BACKTESTING ENGINE */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm" />
            <span>Algotrading Backtester</span>
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            The strategy simulator executes trades chronologically on raw historical candlestick arrays. Look-ahead bias is strictly prevented by computing indicator steps sequentially, preventing future leakage. Metrics calculations include:
          </p>
          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-3 bg-slate-950/40 border border-slate-900 rounded-lg flex justify-between">
              <span className="text-slate-500">Sharpe Ratio:</span>
              <span className="text-slate-300">Risk-adjusted return ratio</span>
            </div>
            <div className="p-3 bg-slate-950/40 border border-slate-900 rounded-lg flex justify-between">
              <span className="text-slate-500">Max Drawdown:</span>
              <span className="text-slate-300">Peak-to-trough depreciation limits</span>
            </div>
          </div>
        </section>

        {/* SECTION 5: SAFETY COMPLIANCE & DISCLAIMER */}
        <section className="p-5 border border-rose-500/20 bg-rose-500/5 rounded-xl space-y-3">
          <h2 className="text-xs font-bold text-rose-455 uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" />
            <span>System Compliance Disclaimer</span>
          </h2>
          <p className="text-[10px] text-rose-300/80 leading-relaxed">
            NEXUS is an academic final-year project developed solely for research purposes. The platform utilizes simulated databases and mock data providers. No real capital allocations or orders should be made using metrics displayed on this platform.
          </p>
        </section>

      </div>
    </div>
  );
}
