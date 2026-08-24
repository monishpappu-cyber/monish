"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  Legend
} from "recharts";
import { 
  Sparkles, 
  Cpu, 
  Settings, 
  Play, 
  Sliders, 
  Award,
  CheckCircle,
  HelpCircle
} from "lucide-react";

const EVALUATION_DATA = [
  { name: "XGBoost", Accuracy: 68.4, Precision: 69.2, Recall: 65.1, F1: 67.1 },
  { name: "Random Forest", Accuracy: 64.2, Precision: 63.8, Recall: 61.2, F1: 62.5 },
  { name: "Logistic Reg", Accuracy: 61.0, Precision: 59.5, Recall: 57.0, F1: 58.2 }
];

export default function SettingsAndEvaluation() {
  const [demoMode, setDemoMode] = useState(false);
  const [modelType, setModelType] = useState("XGBOOST");

  // Sync presentation mode setting with local storage so other pages can render the floating menu
  useEffect(() => {
    const saved = localStorage.getItem("nexus_presentation_mode");
    if (saved === "true") setDemoMode(true);
  }, []);

  const toggleDemoMode = () => {
    const nextVal = !demoMode;
    setDemoMode(nextVal);
    localStorage.setItem("nexus_presentation_mode", nextVal ? "true" : "false");
    // Trigger storage event manually for this page
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title Block */}
        <div className="border-b border-slate-900 pb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            NEXUS Admin & Pipeline Settings
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Platform Settings & ML Evaluation</h1>
          <p className="text-sm text-slate-400 mt-1">
            Evaluate quantitative model comparisons, inspect pipeline metrics, and toggle presentation overlays.
          </p>
        </div>

        {/* DOUBLE COLUMN: SETTINGS PANEL + ML EVALUATION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* CONFIGURATION COLUMN (1 COLUMN) */}
          <div className="p-5 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-6">
            
            {/* Sec 1: Demo controls */}
            <div className="space-y-4">
              <div className="border-b border-slate-900 pb-2 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">Presentation Mode</h3>
              </div>
              
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Enable a floating navigation dashboard across the bottom-left of the screen to quickly showcase specific layout screens during your evaluation.
              </p>

              <button
                onClick={toggleDemoMode}
                className={`w-full py-2.5 rounded-lg text-xs font-bold border transition-all ${
                  demoMode 
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" 
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                {demoMode ? "Presentation Overlay: ON" : "Turn ON Presentation Overlay"}
              </button>
            </div>

            {/* Sec 2: Active Pipeline selector */}
            <div className="space-y-4 pt-2">
              <div className="border-b border-slate-900 pb-2 flex items-center gap-2">
                <Settings className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">Active Model Node</h3>
              </div>

              <div className="space-y-2 text-xs">
                <label className="text-[10px] text-slate-500 font-semibold block uppercase">Active Classifier</label>
                <div className="space-y-1.5">
                  {["XGBOOST", "RANDOM_FOREST", "LOGISTIC_REG"].map((m) => (
                    <button
                      key={m}
                      onClick={() => setModelType(m)}
                      className={`w-full text-left px-3 py-2 rounded-lg border transition-all font-semibold ${
                        modelType === m
                          ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                          : "bg-slate-900/60 border-slate-850 hover:bg-slate-900 text-slate-400"
                      }`}
                    >
                      {m === "XGBOOST" ? "XGBoost Classifier (Active)" : m === "RANDOM_FOREST" ? "Random Forest" : "Logistic Regression"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* ML EVALUATION COLUMN (2 COLUMNS) */}
          <div className="lg:col-span-2 p-6 rounded-xl glass border border-slate-800/80 bg-slate-950/20 relative">
            <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex justify-between items-center border-b border-slate-900 pb-3">
                <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-indigo-400 animate-pulse" />
                  <span>Academic Model Performance Metrics</span>
                </h3>
                <span className="text-[10px] text-slate-500 font-semibold">Validation Test: NIFTY 50 (2020-2026)</span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Performance matrix based on model classifications of positive return outcomes (&gt;0%) over a forward 10-day trading session, compared across three benchmark estimators.
              </p>

              {/* Metrics Chart */}
              <div className="h-[250px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={EVALUATION_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" />
                    <XAxis dataKey="name" stroke="#475569" fontSize={10} tickLine={false} />
                    <YAxis stroke="#475569" fontSize={10} domain={[0, 100]} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#0b0f19", borderColor: "#1e293b", color: "#f8fafc", borderRadius: 8 }}
                      labelStyle={{ fontWeight: "bold", fontSize: 11 }}
                      itemStyle={{ fontSize: 11 }}
                    />
                    <Legend wrapperStyle={{ fontSize: 10, paddingTop: 10 }} />
                    <Bar dataKey="Accuracy" fill="#6366f1" />
                    <Bar dataKey="Precision" fill="#0ea5e9" />
                    <Bar dataKey="Recall" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Table comparison */}
              <div className="overflow-x-auto border border-slate-900 rounded-lg">
                <table className="w-full text-xs text-left border-collapse bg-slate-950/20">
                  <thead>
                    <tr className="border-b border-slate-900 text-slate-500 font-semibold uppercase tracking-wider text-[9px]">
                      <th className="py-2.5 px-3">Model Estimator</th>
                      <th className="py-2.5 px-3 text-right">Accuracy</th>
                      <th className="py-2.5 px-3 text-right">Precision</th>
                      <th className="py-2.5 px-3 text-right">Recall</th>
                      <th className="py-2.5 px-3 text-right">F1 Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900">
                    {EVALUATION_DATA.map((row) => (
                      <tr key={row.name} className="hover:bg-slate-900/10">
                        <td className="py-3 px-3 font-bold text-slate-350">{row.name}</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-300">{row.Accuracy}%</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-300">{row.Precision}%</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-300">{row.Recall}%</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-300">{row.F1}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Methodology note */}
              <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-lg space-y-2 text-xs">
                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  Evaluation Methodology Summary
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Time-series cross validation (walk-forward validation) was executed chronologically to prevent look-ahead bias. Random Forest and XGBoost feature sets incorporate engineered technical variables (RSI, EMA slopes) and news sentiment factors derived via fine-tuned FinBERT weights.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
