"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  TrendingDown, 
  Sparkles, 
  ChevronRight, 
  RefreshCw, 
  Flame,
  LayoutGrid,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { MOCK_INDICES, MOCK_HEATMAP, MOCK_MOVERS, IndexData, MarketMover } from "@/lib/mockData";
import { getMarketIndices } from "@/lib/api";

export default function Dashboard() {
  const [indices, setIndices] = useState<IndexData[]>(MOCK_INDICES);
  const [activeTab, setActiveTab] = useState<"gainers" | "losers" | "active">("gainers");
  const [isUpdating, setIsUpdating] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  // Load from API
  useEffect(() => {
    getMarketIndices().then(data => setIndices(data));
  }, []);

  // Update current time on client side
  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    const timeTimer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timeTimer);
  }, []);

  // Simple animation mock: simulate small price changes every 6s to show "alive" data
  useEffect(() => {
    const timer = setInterval(() => {
      setIsUpdating(true);
      setIndices((prev) =>
        prev.map((idx) => {
          const deltaPercent = (Math.random() - 0.48) * 0.15; // small fluctuation
          const deltaValue = idx.value * (deltaPercent / 100);
          const newValue = idx.value + deltaValue;
          const newChange = idx.change + deltaValue;
          const newChangePercent = (newChange / (idx.value - idx.change)) * 100;
          return {
            ...idx,
            value: parseFloat(newValue.toFixed(2)),
            change: parseFloat(newChange.toFixed(2)),
            changePercent: parseFloat(newChangePercent.toFixed(2)),
            history: [...idx.history.slice(1), parseFloat(newValue.toFixed(2))]
          };
        })
      );
      setTimeout(() => setIsUpdating(false), 800);
    }, 60000); // Trigger every minute

    return () => clearInterval(timer);
  }, []);

  // Sizing mapping for heatmap tiles based on relative market cap
  const getTileSizeClass = (cap: number) => {
    if (cap > 1200000) return "col-span-2 row-span-2 h-[120px]";
    if (cap > 700000) return "col-span-2 row-span-1 h-[80px]";
    return "col-span-1 row-span-1 h-[80px]";
  };

  // Color mapping based on performance percent
  const getHeatmapBg = (change: number) => {
    if (change > 2) return "bg-emerald-950/60 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/60";
    if (change > 0.5) return "bg-emerald-900/30 border-emerald-500/25 text-emerald-400 hover:bg-emerald-900/50";
    if (change >= 0) return "bg-slate-900/50 border-slate-800 text-slate-300 hover:bg-slate-800/50";
    if (change > -1) return "bg-rose-900/20 border-rose-500/20 text-rose-400 hover:bg-rose-900/40";
    return "bg-rose-950/60 border-rose-500/40 text-rose-300 hover:bg-rose-900/60";
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Banner Row */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6 mb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            AI Analytics Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Good morning, Research Team
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Here is the current structural outlook for the Indian Equities market.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-500 font-semibold uppercase">Market Status</div>
            <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5 mt-0.5 justify-end">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Feed Active ({currentTime})
            </div>
          </div>
          <button
            onClick={async () => {
              setIsUpdating(true);
              const data = await getMarketIndices();
              setIndices(data);
              setIsUpdating(false);
            }}
            className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 hover:bg-slate-850 text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center"
            title="Refresh feeds"
          >
            <RefreshCw className={`w-4 h-4 ${isUpdating ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* MARKET OVERVIEW TICKERS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {indices.map((idx) => {
            const isPositive = idx.change >= 0;
            return (
              <motion.div
                key={idx.symbol}
                layout
                className="p-4 rounded-xl glass border border-slate-800/80 hover:border-slate-700/60 shadow-lg relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400">{idx.symbol}</span>
                    <span className="text-[9px] text-slate-500 font-medium">1D Trend</span>
                  </div>
                  
                  {/* Animated Value */}
                  <div className="text-xl font-extrabold mt-2 text-slate-100 flex items-baseline gap-1.5">
                    {idx.value.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </div>

                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className={`text-xs font-bold flex items-center gap-0.5 ${isPositive ? "text-emerald-500" : "text-rose-500"}`}>
                      {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                      {isPositive ? "+" : ""}{idx.changePercent}%
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {isPositive ? "+" : ""}{idx.change.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Index mini chart */}
                <div className="h-10 w-full mt-4 flex items-end">
                  <svg className={`w-full h-full overflow-visible ${isPositive ? "text-emerald-500" : "text-rose-500"}`} viewBox="0 0 100 30" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={`gradient-${idx.symbol}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={isPositive ? "rgba(16, 185, 129, 0.25)" : "rgba(244, 63, 94, 0.25)"} />
                        <stop offset="100%" stopColor={isPositive ? "rgba(16, 185, 129, 0)" : "rgba(244, 63, 94, 0)"} />
                      </linearGradient>
                    </defs>
                    <path
                      d={`M0,30 L0,${30 - (idx.history[0] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25} 
                          L16,${30 - (idx.history[1] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L32,${30 - (idx.history[2] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L48,${30 - (idx.history[3] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L64,${30 - (idx.history[4] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L80,${30 - (idx.history[5] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L100,${30 - (idx.history[6] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L100,30 Z`}
                      fill={`url(#gradient-${idx.symbol})`}
                    />
                    <path
                      d={`M0,${30 - (idx.history[0] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25} 
                          L16,${30 - (idx.history[1] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L32,${30 - (idx.history[2] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L48,${30 - (idx.history[3] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L64,${30 - (idx.history[4] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L80,${30 - (idx.history[5] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}
                          L100,${30 - (idx.history[6] - Math.min(...idx.history)) / (Math.max(...idx.history) - Math.min(...idx.history)) * 25}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* DOUBLE COLUMN: SECTOR HEATMAP + MARKET MOVERS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* SECTOR HEATMAP PANEL (LEFT 2 COLUMNS) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-indigo-400" />
                <span>Sector Heatmap</span>
              </h2>
              <span className="text-[10px] text-slate-500 font-semibold">Tiled by Market Cap | Colored by Performance</span>
            </div>

            {/* Heatmap Grid container */}
            <div className="space-y-6">
              {MOCK_HEATMAP.map((sector) => (
                <div key={sector.name} className="space-y-2">
                  <span className="text-xs font-bold text-slate-400 block px-1">{sector.name}</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {sector.items.map((company) => {
                      const isPositive = company.change >= 0;
                      return (
                        <Link
                          key={company.symbol}
                          href={`/stocks/${company.symbol}`}
                          className={`p-3 rounded-lg border transition-all duration-200 flex flex-col justify-between ${getHeatmapBg(company.change)}`}
                        >
                          <div className="flex justify-between items-start">
                            <span className="font-extrabold text-sm tracking-tight">{company.symbol}</span>
                            <span className={`text-[10px] font-bold ${isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                              {isPositive ? "+" : ""}{company.change}%
                            </span>
                          </div>
                          <span className="text-[9px] text-slate-400 truncate mt-3 font-medium block">
                            {company.name}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MARKET MOVERS (RIGHT 1 COLUMN) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-400" />
                <span>Market Movers</span>
              </h2>
            </div>

            {/* Movers Switch Tabs */}
            <div className="flex border border-slate-800 rounded-lg p-1 bg-slate-950/60">
              <button
                onClick={() => setActiveTab("gainers")}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  activeTab === "gainers" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Gainers
              </button>
              <button
                onClick={() => setActiveTab("losers")}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  activeTab === "losers" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Losers
              </button>
              <button
                onClick={() => setActiveTab("active")}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  activeTab === "active" ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Most Active
              </button>
            </div>

            {/* Table layout for Active Tab */}
            <div className="space-y-2 bg-[#0d1222]/30 border border-slate-800/80 rounded-xl p-3 max-h-[460px] overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="divide-y divide-slate-800/60"
                >
                  {MOCK_MOVERS[activeTab].map((item: MarketMover) => {
                    const isPositive = item.change >= 0;
                    return (
                      <Link
                        key={item.symbol}
                        href={`/stocks/${item.symbol}`}
                        className="flex items-center justify-between py-3 hover:bg-slate-800/20 px-2 rounded-lg transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-xs font-bold text-slate-300 group-hover:border-indigo-500/50 group-hover:text-indigo-400 transition-colors">
                            {item.symbol}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-200 group-hover:text-slate-100">
                              {item.company}
                            </div>
                            <div className="text-[10px] text-slate-500 font-medium">Vol: {item.volume}</div>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-xs font-extrabold text-slate-200">
                            ₹{item.price.toLocaleString("en-IN")}
                          </div>
                          <div className={`text-[10px] font-bold mt-0.5 flex items-center gap-0.5 justify-end ${isPositive ? "text-emerald-500" : "text-rose-500"}`}>
                            {isPositive ? "+" : ""}{item.changePercent}%
                          </div>
                        </div>

                        {/* AI Score pill */}
                        <div className="pl-4">
                          <div className="flex flex-col items-center justify-center bg-indigo-500/10 border border-indigo-500/20 px-2 py-1 rounded-md text-[9px] font-semibold text-indigo-400 group-hover:bg-indigo-500/20 transition-all">
                            <Sparkles className="w-2.5 h-2.5 mb-0.5" />
                            <span>{item.aiScore}</span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
