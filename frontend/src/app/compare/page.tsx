"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";
import { 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  ArrowLeft, 
  Info,
  Scale,
  Brain,
  Zap,
  DollarSign
} from "lucide-react";
import { getStockDetail } from "@/lib/mockData";

export default function StockComparison() {
  const [stockA, setStockA] = useState("TCS");
  const [stockB, setStockB] = useState("INFY");

  const detailsA = getStockDetail(stockA);
  const detailsB = getStockDetail(stockB);

  // Generate combined chart data for normalized comparison (re-scaled to base 100)
  const chartData = detailsA.history1M.map((item, idx) => {
    const valA = item.value;
    const valB = detailsB.history1M[idx]?.value || valA;
    
    // Normalize relative to the first value in history (day 0 = 100)
    const baseA = detailsA.history1M[0].value;
    const baseB = detailsB.history1M[0].value;
    
    return {
      time: item.time,
      [stockA]: parseFloat(((valA / baseA) * 100).toFixed(1)),
      [stockB]: parseFloat(((valB / baseB) * 100).toFixed(1))
    };
  });

  const compareMetrics = [
    { label: "Current Price", valA: `₹${detailsA.price.toLocaleString()}`, valB: `₹${detailsB.price.toLocaleString()}` },
    { label: "Daily Change", valA: `${detailsA.changePercent}%`, valB: `${detailsB.changePercent}%`, isPnL: true },
    { label: "Market Capitalization", valA: detailsA.marketCap, valB: detailsB.marketCap },
    { label: "P/E Ratio", valA: detailsA.peRatio.toString(), valB: detailsB.peRatio.toString() },
    { label: "NEXUS AI Score", valA: `${detailsA.aiScore}/100`, valB: `${detailsB.aiScore}/100`, highlight: true },
    { label: "Fundamental Score", valA: `${detailsA.fundamentals.score}/100`, valB: `${detailsB.fundamentals.score}/100` },
    { label: "Technical RSI (14)", valA: detailsA.technicals.rsi.toString(), valB: detailsB.technicals.rsi.toString() },
    { label: "Sentiment Index", valA: `+${detailsA.sentiment.compositeScore}`, valB: `+${detailsB.sentiment.compositeScore}` },
    { label: "Systematic Beta", valA: detailsA.risk.beta.toString(), valB: detailsB.risk.beta.toString() },
    { label: "Risk Category", valA: detailsA.risk.rating, valB: detailsB.risk.rating }
  ];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title Block */}
        <div className="border-b border-slate-900 pb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            NEXUS Comparison Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Asset Comparison Engine</h1>
          <p className="text-sm text-slate-400 mt-1">
            Compare valuation metrics, technical indicators, news sentiments, and model confidence scores side-by-side.
          </p>
        </div>

        {/* SELECT PANEL */}
        <div className="p-4 rounded-xl glass border border-slate-800/80 bg-slate-950/20 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1 w-full space-y-1">
            <label className="text-[10px] text-slate-500 font-semibold uppercase block">Stock Asset A</label>
            <select
              value={stockA}
              onChange={(e) => setStockA(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none"
            >
              <option value="TCS">TCS (Tata Consultancy Services)</option>
              <option value="INFY">INFY (Infosys Limited)</option>
              <option value="RELIANCE">RELIANCE (Reliance Industries)</option>
              <option value="HDFCBANK">HDFCBANK (HDFC Bank Limited)</option>
            </select>
          </div>

          <div className="shrink-0 p-2 text-slate-500 hidden sm:block">
            <Scale className="w-5 h-5" />
          </div>

          <div className="flex-1 w-full space-y-1">
            <label className="text-[10px] text-slate-500 font-semibold uppercase block">Stock Asset B</label>
            <select
              value={stockB}
              onChange={(e) => setStockB(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none"
            >
              <option value="INFY">INFY (Infosys Limited)</option>
              <option value="TCS">TCS (Tata Consultancy Services)</option>
              <option value="RELIANCE">RELIANCE (Reliance Industries)</option>
              <option value="HDFCBANK">HDFCBANK (HDFC Bank Limited)</option>
            </select>
          </div>
        </div>

        {/* COMPARISON METRICS GRID */}
        <div className="p-6 rounded-xl glass border border-slate-800/80 bg-slate-950/20 space-y-4">
          <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Performance Parameter Grid</span>
            </h2>
            <span className="text-[10px] text-slate-500 font-semibold">Side-by-side matrices</span>
          </div>

          <div className="divide-y divide-slate-850">
            {compareMetrics.map((row) => {
              const isHighlight = row.highlight;
              return (
                <div key={row.label} className="grid grid-cols-3 py-3 px-2 hover:bg-slate-900/10 rounded transition-colors text-xs items-center">
                  <span className={`text-slate-400 font-medium ${isHighlight ? "text-indigo-400 font-bold" : ""}`}>
                    {row.label}
                  </span>
                  
                  {/* Stock A Value */}
                  <span className={`font-mono text-center font-bold ${
                    row.isPnL 
                      ? row.valA.startsWith("+") ? "text-emerald-500" : "text-rose-500"
                      : isHighlight ? "text-indigo-455 font-extrabold text-sm" : "text-slate-200"
                  }`}>
                    {row.valA}
                  </span>

                  {/* Stock B Value */}
                  <span className={`font-mono text-center font-bold ${
                    row.isPnL 
                      ? row.valB.startsWith("+") ? "text-emerald-500" : "text-rose-500"
                      : isHighlight ? "text-indigo-455 font-extrabold text-sm" : "text-slate-200"
                  }`}>
                    {row.valB}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* NORMALIZED PERFORMANCE CHART */}
        <div className="p-6 rounded-xl glass border border-slate-800/80 space-y-4">
          <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Scale className="w-4 h-4 text-indigo-400" />
              <span>Relative Performance Index (1-Month)</span>
            </h2>
            <span className="text-[10px] text-slate-500 font-semibold">Normalized to Base 100</span>
          </div>

          <div className="h-[240px] w-full relative">
            <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0b0f19", borderColor: "#1e293b", color: "#f8fafc", borderRadius: 8 }}
                  labelStyle={{ fontWeight: "bold", fontSize: 11 }}
                  itemStyle={{ fontSize: 11 }}
                />
                <Line type="monotone" dataKey={stockA} stroke="#6366f1" strokeWidth={1.5} name={stockA} />
                <Line type="monotone" dataKey={stockB} stroke="#0ea5e9" strokeWidth={1.5} name={stockB} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="flex gap-4 text-[9px] text-slate-500 justify-end">
            <div className="flex items-center gap-1"><div className="w-2.5 h-0.5 bg-indigo-500" /><span>{stockA} Index</span></div>
            <div className="flex items-center gap-1"><div className="w-2.5 h-0.5 bg-sky-500" /><span>{stockB} Index</span></div>
          </div>
        </div>

      </div>
    </div>
  );
}
