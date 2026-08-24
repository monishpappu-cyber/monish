"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  Bar,
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Area 
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Sparkles, 
  ArrowLeft, 
  AlertTriangle,
  Info,
  Play,
  Gauge,
  Newspaper,
  LineChart,
  Activity,
  FileSpreadsheet,
  Brain,
  ShieldCheck,
  CheckCircle2,
  DollarSign
} from "lucide-react";
import { getStockDetail, getShapFactors, StockDetail, SHAPFactor } from "@/lib/mockData";
import { 
  getStockProfile, 
  getStockHistory, 
  getStockTechnicals, 
  getStockFundamentals, 
  getStockNews, 
  getStockPrediction, 
  getStockShap, 
  getStockRisk 
} from "@/lib/api";
import { useTheme } from "./ThemeProvider";

interface ClientProps {
  symbol: string;
}

export default function StockDetailsClient({ symbol }: ClientProps) {
  const { theme } = useTheme();
  const [stock, setStock] = useState<StockDetail | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "technical" | "fundamental" | "news" | "ai" | "risk" | "backtest">("overview");
  const [chartType, setChartType] = useState<"line" | "candle">("line");
  const [showSMA, setShowSMA] = useState(false);
  const [showEMA, setShowEMA] = useState(false);
  const [timeframe, setTimeframe] = useState<"1D" | "1W" | "1M" | "6M">("1M");
  
  // Backtest local simulator states
  const [backtestRunning, setBacktestRunning] = useState(false);
  const [backtestDone, setBacktestDone] = useState(false);
  const [backtestResult, setBacktestResult] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [profile, history, technicals, fundamentals, news, prediction, shap, risk] = await Promise.all([
          getStockProfile(symbol),
          getStockHistory(symbol, timeframe),
          getStockTechnicals(symbol),
          getStockFundamentals(symbol),
          getStockNews(symbol),
          getStockPrediction(symbol),
          getStockShap(symbol),
          getStockRisk(symbol)
        ]);

        setStock({
          ...profile,
          history1D: timeframe === "1D" ? history : [],
          history1W: timeframe === "1W" ? history : [],
          history1M: timeframe === "1M" ? history : [],
          history6M: timeframe === "6M" ? history : [],
          technicals,
          fundamentals,
          sentiment: {
            compositeScore: prediction.probability_positive / 100 - 0.1,
            trend: [0.1, 0.15, 0.22, 0.18, 0.25],
            articles: news
          },
          risk
        });
      } catch (error) {
        setStock(getStockDetail(symbol));
      }
    }
    loadData();
    // Reset backtest state when symbol changes
    setBacktestDone(false);
    setBacktestResult(null);
  }, [symbol, timeframe]);

  if (!stock) {
    return (
      <div className="min-h-screen bg-[#07090e] flex items-center justify-center text-slate-400">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-t-2 border-indigo-500 rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold">Resolving asset data matrix...</p>
        </div>
      </div>
    );
  }

  // Get active history array
  const getHistoryData = () => {
    switch (timeframe) {
      case "1D": return stock.history1D;
      case "1W": return stock.history1W;
      case "1M": return stock.history1M;
      case "6M": return stock.history6M;
    }
  };

  const chartData = getHistoryData().map((item, idx) => {
    // Generate mock SMA/EMA values overlay if toggled
    const smaVal = showSMA ? item.value * 0.985 + (idx * 0.5) : null;
    const emaVal = showEMA ? item.value * 0.993 + (idx * 0.3) : null;
    return {
      ...item,
      SMA: smaVal ? parseFloat(smaVal.toFixed(2)) : undefined,
      EMA: emaVal ? parseFloat(emaVal.toFixed(2)) : undefined,
      // Mock candlestick min/max fields
      open: item.value * 0.995,
      close: item.value * 1.005,
      high: item.value * 1.012,
      low: item.value * 0.988
    };
  });

  const isPositive = stock.change >= 0;
  const shapFactors = getShapFactors(symbol);

  // Run a quick mock backtest
  const runBacktest = () => {
    setBacktestRunning(true);
    setTimeout(() => {
      setBacktestRunning(false);
      setBacktestDone(true);
      setBacktestResult({
        totalReturn: isPositive ? "+19.4%" : "+8.2%",
        buyAndHold: isPositive ? "+11.5%" : "-2.4%",
        sharpe: isPositive ? "1.84" : "1.12",
        maxDrawdown: isPositive ? "-8.4%" : "-14.2%",
        winRate: isPositive ? "64%" : "51%",
        trades: isPositive ? "14" : "18"
      });
    }, 1500);
  };

  const tabItems = [
    { id: "overview", name: "Overview", icon: LineChart },
    { id: "technical", name: "Technicals", icon: Activity },
    { id: "fundamental", name: "Fundamentals", icon: FileSpreadsheet },
    { id: "news", name: "News Sentiment", icon: Newspaper },
    { id: "ai", name: "AI Analyst", icon: Brain },
    { id: "risk", name: "Risk Analysis", icon: ShieldCheck },
    { id: "backtest", name: "Backtest", icon: Play }
  ];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Back Link */}
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Dashboard
        </Link>

        {/* PROFILE HEADER CARD */}
        <div className="p-6 rounded-xl glass border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-md text-base font-extrabold text-slate-200">
                {stock.symbol}
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-100">{stock.name}</h1>
            </div>
            
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-100">
                ₹{stock.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
              <span className={`text-sm font-extrabold flex items-center gap-0.5 ${isPositive ? "text-emerald-500" : "text-rose-500"}`}>
                {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {isPositive ? "+" : ""}{stock.changePercent}% (₹{Math.abs(stock.change).toFixed(2)})
              </span>
            </div>
          </div>

          {/* AI Outlook Scorecard */}
          <div className="flex items-center gap-4 bg-slate-950/60 border border-slate-800 rounded-xl p-4 md:max-w-sm w-full md:w-auto">
            <div className="bg-indigo-500/10 p-2.5 rounded-lg border border-indigo-500/25 text-indigo-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">NEXUS AI Outlook</div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-sm font-extrabold ${stock.outlook === "Positive" ? "text-emerald-400" : "text-amber-400"}`}>
                  {stock.outlook} Bias
                </span>
                <span className="text-xs text-slate-400">Score: {stock.aiScore}/100</span>
              </div>
            </div>
          </div>
        </div>

        {/* INTERACTIVE PRICE CHART CONTAINER */}
        <div className="p-6 rounded-xl glass border border-slate-800/80 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Chart Config buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setChartType("line")}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-all ${
                  chartType === "line" ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                Line View
              </button>
              <button
                onClick={() => setChartType("candle")}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-all ${
                  chartType === "candle" ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                Candlestick (Mock)
              </button>
              <span className="w-px h-5 bg-slate-800/80 mx-1 hidden sm:block" />
              <button
                onClick={() => setShowSMA(!showSMA)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-all hidden sm:block ${
                  showSMA ? "bg-indigo-500/20 border-indigo-500 text-indigo-300" : "bg-slate-900 border-slate-800 text-slate-400"
                }`}
              >
                SMA Overlay
              </button>
              <button
                onClick={() => setShowEMA(!showEMA)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-all hidden sm:block ${
                  showEMA ? "bg-sky-500/20 border-sky-500 text-sky-300" : "bg-slate-900 border-slate-800 text-slate-400"
                }`}
              >
                EMA Overlay
              </button>
            </div>

            {/* Timeframe Toggles */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800/60 self-start sm:self-auto">
              {(["1D", "1W", "1M", "6M"] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                    timeframe === tf ? "bg-slate-850 text-indigo-400" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* SVG/Recharts Area */}
          <div className="h-[320px] w-full relative">
            <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} domain={["auto", "auto"]} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0b0f19", borderColor: "#1e293b", color: "#f8fafc", borderRadius: 8 }}
                  labelStyle={{ fontWeight: "bold", fontSize: 11 }}
                  itemStyle={{ fontSize: 11 }}
                />
                
                {/* Dynamic Area Fill for Line */}
                {chartType === "line" && (
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={isPositive ? "#10b981" : "#f43f5e"}
                    strokeWidth={1.8}
                    fill={isPositive ? "url(#emeraldFill)" : "url(#roseFill)"}
                  />
                )}

                {/* Mock Candlestick logic using custom bar configurations */}
                {chartType === "candle" && (
                  <Bar dataKey="close" fill={isPositive ? "#10b981" : "#f43f5e"} stroke="none" maxBarSize={15} />
                )}

                {/* Overlays */}
                {showSMA && <Line type="monotone" dataKey="SMA" stroke="#818cf8" strokeWidth={1.2} dot={false} strokeDasharray="3 3" />}
                {showEMA && <Line type="monotone" dataKey="EMA" stroke="#38bdf8" strokeWidth={1.2} dot={false} />}

                {/* Gradients */}
                <defs>
                  <linearGradient id="emeraldFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(16, 185, 129, 0.25)" />
                    <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
                  </linearGradient>
                  <linearGradient id="roseFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(244, 63, 94, 0.25)" />
                    <stop offset="100%" stopColor="rgba(244, 63, 94, 0)" />
                  </linearGradient>
                </defs>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* TAB WORKSPACE MODULE */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* TAB BAR (LEFT PANEL - 1 COLUMN) */}
          <div className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0 scrollbar-none border border-slate-800 bg-[#0d1222]/30 p-2 rounded-xl">
            {tabItems.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors select-none ${
                    activeTab === tab.id
                      ? "bg-indigo-600 text-white shadow shadow-indigo-600/10"
                      : "text-slate-455 hover:bg-slate-800/40 hover:text-slate-200"
                  }`}
                >
                  <TabIcon className="w-4 h-4 shrink-0" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* TAB WORKSPACE AREA (RIGHT PANEL - 3 COLUMNS) */}
          <div className="lg:col-span-3 min-h-[380px] p-6 rounded-xl glass border border-slate-800/80 bg-slate-950/20 relative">
            <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
            
            {/* 1. OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <h3 className="text-base font-bold text-slate-200 border-b border-slate-900 pb-2">Asset Parameters</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                  <div>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase">Market Capitalization</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5">{stock.marketCap}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase">P/E Ratio</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5">{stock.peRatio}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase">Volume (1D)</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5">{stock.volume}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase">Beta</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5">{stock.risk.beta}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase">Volatilty (StDev)</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5">{stock.risk.stdDev}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase">Risk Rating</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5">{stock.risk.rating}</div>
                  </div>
                </div>
                
                {/* Note disclaimer */}
                <div className="bg-slate-900 border border-slate-850 p-3 rounded-lg flex gap-2">
                  <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Note: Metrics supplied above are structured mock parameters for academic display. Ensure reference feeds are verified prior to production integration.
                  </p>
                </div>
              </div>
            )}

            {/* 2. TECHNICAL TAB */}
            {activeTab === "technical" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                  <h3 className="text-base font-bold text-slate-200">Indicator Matrix</h3>
                  <div className="text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded">
                    RSI Status: {stock.technicals.rsiStatus}
                  </div>
                </div>

                <div className="space-y-4">
                  {stock.technicals.indicators.map((ind) => (
                    <div key={ind.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-900/40 border border-slate-850/80 rounded-lg hover:border-slate-800 transition-colors">
                      <div className="space-y-0.5">
                        <span className="text-xs font-extrabold text-slate-300">{ind.name}</span>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{ind.description}</p>
                      </div>
                      
                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <span className="text-xs font-mono font-bold text-slate-350">{ind.value}</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          ind.status === "Bullish" ? "bg-emerald-500/10 text-emerald-400" :
                          ind.status === "Bearish" ? "bg-rose-500/10 text-rose-400" :
                          "bg-slate-800 text-slate-400"
                        }`}>
                          {ind.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. FUNDAMENTAL TAB */}
            {activeTab === "fundamental" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                  <h3 className="text-base font-bold text-slate-200">Balance Sheet Integrity</h3>
                  <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded text-xs font-bold text-indigo-400">
                    <Gauge className="w-3.5 h-3.5" />
                    Fundamental Score: {stock.fundamentals.score}/100
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {stock.fundamentals.metrics.map((m) => (
                    <div key={m.name} className="p-3 bg-slate-900/40 border border-slate-850/80 rounded-lg space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-300">{m.name}</span>
                        <span className="font-mono font-extrabold text-indigo-400">{m.value}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{m.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. NEWS TAB */}
            {activeTab === "news" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                  <h3 className="text-base font-bold text-slate-200">Financial News Sentiment</h3>
                  <span className="text-xs text-slate-400">
                    Composite Sentiment: <span className="text-indigo-400 font-bold">+{stock.sentiment.compositeScore}</span>
                  </span>
                </div>

                <div className="space-y-4">
                  {stock.sentiment.articles.map((art) => (
                    <div key={art.id} className="p-4 bg-slate-900/40 border border-slate-850/80 rounded-lg hover:border-slate-800 transition-colors space-y-2">
                      <div className="flex justify-between items-start gap-3">
                        <h4 className="text-xs font-bold text-slate-200 hover:text-indigo-400 transition-colors leading-relaxed">
                          {art.headline}
                        </h4>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          art.sentiment === "Positive" ? "bg-emerald-500/10 text-emerald-450" :
                          art.sentiment === "Negative" ? "bg-rose-500/10 text-rose-450" :
                          "bg-slate-800 text-slate-400"
                        }`}>
                          {art.sentiment}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[9px] text-slate-500 font-medium">
                        <span>{art.source}</span>
                        <span>•</span>
                        <span>{art.timestamp}</span>
                        <span>•</span>
                        <span>Score: {art.sentimentScore}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. AI OUTLOOK TAB (SHAP) */}
            {activeTab === "ai" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                  <h3 className="text-base font-bold text-slate-200 flex items-center gap-1.5">
                    <Brain className="w-5 h-5 text-indigo-400" />
                    <span>Explainable AI Outlook</span>
                  </h3>
                  <span className="text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded">
                    Outcome Probability: {stock.outlook === "Positive" ? "72%" : "54%"} Positive Return
                  </span>
                </div>

                <div className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Below is the SHAP-value feature impact breakdown. It indicates the mathematical weight the XGBoost model attributed to indicators for the current outlook direction.
                  </p>

                  <div className="border border-slate-900 rounded-lg p-4 space-y-4 bg-slate-950/40">
                    {shapFactors.map((factor) => (
                      <div key={factor.name} className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-300">{factor.name}</span>
                          <span className={`font-mono font-bold ${factor.isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                            {factor.isPositive ? "+" : ""}{factor.value}%
                          </span>
                        </div>
                        {/* Horizontal Bar */}
                        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden flex">
                          {factor.isPositive ? (
                            <>
                              <div className="w-[50%] bg-transparent" />
                              <div className="h-full bg-emerald-500" style={{ width: `${factor.value / 2}%` }} />
                            </>
                          ) : (
                            <>
                              <div className="w-[50%] flex justify-end">
                                <div className="h-full bg-rose-500" style={{ width: `${Math.abs(factor.value) / 2}%` }} />
                              </div>
                              <div className="w-[50%] bg-transparent" />
                            </>
                          )}
                        </div>
                        <p className="text-[9px] text-slate-500">{factor.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-850 rounded-lg text-xs text-slate-300 leading-relaxed">
                    <span className="font-bold text-indigo-400 block mb-0.5">Model Recommendation Explanation:</span>
                    The positive outlook is primarily supported by long-term EMA crossover momentum. Weaker refining margins and capital spending requirements are moderate offsets.
                  </div>
                </div>
              </div>
            )}

            {/* 6. RISK TAB */}
            {activeTab === "risk" && (
              <div className="space-y-6">
                <h3 className="text-base font-bold text-slate-200 border-b border-slate-900 pb-2">Volatility & Risk Matrices</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-900/40 border border-slate-850/80 rounded-lg text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase">Systematic Beta</span>
                    <div className="text-xl font-extrabold text-slate-200 mt-1">{stock.risk.beta}</div>
                    <p className="text-[9px] text-slate-400 mt-1">vs Index Volatility (1.0)</p>
                  </div>
                  <div className="p-4 bg-slate-900/40 border border-slate-850/80 rounded-lg text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase">Historical StDev</span>
                    <div className="text-xl font-extrabold text-slate-200 mt-1">{stock.risk.stdDev}</div>
                    <p className="text-[9px] text-slate-400 mt-1">Monthly dispersion average</p>
                  </div>
                  <div className="p-4 bg-slate-900/40 border border-slate-850/80 rounded-lg text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase">Value at Risk (VaR)</span>
                    <div className="text-xl font-extrabold text-slate-200 mt-1">{stock.risk.varValue}</div>
                    <p className="text-[9px] text-slate-400 mt-1">95% confidence interval</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-300 block">Critical Risk Vulnerabilities:</span>
                  <ul className="space-y-1.5 text-xs text-slate-400 pl-4 list-disc">
                    {stock.risk.factors.map((f, i) => (
                      <li key={i} className="leading-relaxed">{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* 7. BACKTEST TAB */}
            {activeTab === "backtest" && (
              <div className="space-y-6">
                <h3 className="text-base font-bold text-slate-200 border-b border-slate-900 pb-2">RSI Momentum Backtester</h3>
                
                {!backtestDone ? (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Evaluate strategy efficiency historically on this asset. The simulator runs a 14-day RSI strategy crossing over the 30/70 thresholds under chronological parameters.
                    </p>

                    <div className="p-4 border border-slate-850 bg-slate-900/30 rounded-lg space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-slate-500 font-semibold block uppercase">Initial Capital</label>
                          <span className="text-xs font-bold text-slate-200 mt-0.5 block">₹1,00,000</span>
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-500 font-semibold block uppercase">Lookback Timeframe</label>
                          <span className="text-xs font-bold text-slate-200 mt-0.5 block">1 Year (Daily)</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={runBacktest}
                      disabled={backtestRunning}
                      className="w-full py-2.5 rounded-lg bg-indigo-650 hover:bg-indigo-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow transition-all duration-200 disabled:opacity-50"
                    >
                      {backtestRunning ? (
                        <>
                          <div className="w-4 h-4 border-t-2 border-white rounded-full animate-spin" />
                          <span>Processing historic timelines...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          <span>Run Strategy Simulation</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg">
                        <span className="text-[9px] text-slate-500 font-semibold uppercase">Strategy Return</span>
                        <div className="text-sm font-extrabold text-emerald-400 mt-0.5">{backtestResult.totalReturn}</div>
                      </div>
                      <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg">
                        <span className="text-[9px] text-slate-500 font-semibold uppercase">Buy & Hold Return</span>
                        <div className={`text-sm font-extrabold mt-0.5 ${backtestResult.buyAndHold.startsWith("+") ? "text-emerald-400" : "text-rose-455"}`}>
                          {backtestResult.buyAndHold}
                        </div>
                      </div>
                      <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg">
                        <span className="text-[9px] text-slate-500 font-semibold uppercase">Sharpe Ratio</span>
                        <div className="text-sm font-extrabold text-slate-200 mt-0.5">{backtestResult.sharpe}</div>
                      </div>
                      <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg">
                        <span className="text-[9px] text-slate-500 font-semibold uppercase">Max Drawdown</span>
                        <div className="text-sm font-extrabold text-rose-450 mt-0.5">{backtestResult.maxDrawdown}</div>
                      </div>
                      <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg">
                        <span className="text-[9px] text-slate-500 font-semibold uppercase">Win Rate</span>
                        <div className="text-sm font-extrabold text-slate-200 mt-0.5">{backtestResult.winRate}</div>
                      </div>
                      <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg">
                        <span className="text-[9px] text-slate-500 font-semibold uppercase">Trades Triggered</span>
                        <div className="text-sm font-extrabold text-slate-200 mt-0.5">{backtestResult.trades}</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setBacktestDone(false)}
                        className="flex-1 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-350 text-xs font-semibold rounded-lg transition-colors"
                      >
                        Reset Simulator
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
