"use client";

import React from "react";
import Link from "next/link";
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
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
  DollarSign, 
  PieChart as PieIcon, 
  Activity, 
  FileSpreadsheet, 
  History,
  ArrowRight,
  TrendingUp as BenchmarkIcon
} from "lucide-react";
import { usePortfolio } from "@/hooks/usePortfolio";

const COLORS = ["#6366f1", "#0ea5e9", "#10b981", "#f59e0b", "#f43f5e"];

// Portfolio performance history mock data vs Nifty 50
const BENCHMARK_HISTORY = [
  { day: "Mon", portfolio: 1000000, nifty: 1000000 },
  { day: "Tue", portfolio: 1005000, nifty: 1002000 },
  { day: "Wed", portfolio: 1002000, nifty: 1001000 },
  { day: "Thu", portfolio: 1012000, nifty: 1005000 },
  { day: "Fri", portfolio: 1020000, nifty: 1009000 }
];

export default function PortfolioCockpit() {
  const { 
    cash, 
    holdings, 
    transactions, 
    investedValue, 
    currentValue, 
    portfolioValue, 
    totalReturn, 
    totalReturnPercent, 
    dailyPnL, 
    loading 
  } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07090e] flex items-center justify-center text-slate-400">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-t-2 border-indigo-500 rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold">Assembling portfolio matrices...</p>
        </div>
      </div>
    );
  }

  // Pre-process data for Allocation charts
  const allocationData = [
    { name: "Cash Assets", value: cash },
    ...holdings.map((h) => ({ name: h.symbol, value: h.qty * h.currentPrice }))
  ];

  const hasHoldings = holdings.length > 0;

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              NEXUS Portfolio Analyzer
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Virtual Trading Portfolio</h1>
            <p className="text-sm text-slate-400 mt-1">
              Analyze asset allocations, track returns, and test buy/sell order placement.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/paper-trading"
              className="bg-indigo-650 hover:bg-indigo-600 text-white font-semibold text-xs px-5 py-2.5 rounded-lg shadow-lg shadow-indigo-650/10 hover:scale-102 transition-all flex items-center gap-1.5"
            >
              <span>Place Paper Order</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* METRICS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Valuation */}
          <div className="p-4 rounded-xl glass border border-slate-800/80 bg-slate-950/20">
            <span className="text-[10px] text-slate-500 font-semibold uppercase">Portfolio Value</span>
            <div className="text-lg sm:text-2xl font-extrabold text-slate-100 mt-1">
              ₹{portfolioValue.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-[9px] text-slate-500 mt-1">Cash: ₹{cash.toLocaleString("en-IN")}</p>
          </div>

          {/* Card 2: Today's P&L */}
          <div className="p-4 rounded-xl glass border border-slate-800/80 bg-slate-950/20">
            <span className="text-[10px] text-slate-500 font-semibold uppercase">Daily P&L</span>
            <div className={`text-lg sm:text-2xl font-extrabold mt-1 flex items-center gap-1 ${dailyPnL >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
              {dailyPnL >= 0 ? "+" : "-"}₹{Math.abs(dailyPnL).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-[9px] text-slate-500 mt-1">Based on entry points</p>
          </div>

          {/* Card 3: Total Return */}
          <div className="p-4 rounded-xl glass border border-slate-800/80 bg-slate-950/20">
            <span className="text-[10px] text-slate-500 font-semibold uppercase">Total Return</span>
            <div className={`text-lg sm:text-2xl font-extrabold mt-1 flex items-center gap-1 ${totalReturn >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
              {totalReturn >= 0 ? "+" : "-"}₹{Math.abs(totalReturn).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </div>
            <p className={`text-[9px] font-semibold mt-1 ${totalReturn >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
              {totalReturn >= 0 ? "+" : ""}{totalReturnPercent.toFixed(2)}% Return
            </p>
          </div>

          {/* Card 4: Status Disclaimer */}
          <div className="p-4 rounded-xl glass border border-indigo-500/20 bg-indigo-500/5 relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/10 rounded-bl-full pointer-events-none" />
            <span className="text-[10px] text-indigo-400 font-semibold uppercase flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5" />
              Virtual Mode Active
            </span>
            <p className="text-[9px] text-indigo-300/80 leading-relaxed mt-1">
              Initial balance seeded with ₹10,00,000 for safe academic training simulation.
            </p>
          </div>

        </div>

        {/* ANALYTICS CHARTS SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Chart 1: Benchmark Comparison */}
          <div className="p-6 rounded-xl glass border border-slate-800/80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <BenchmarkIcon className="w-4 h-4 text-indigo-400" />
                <span>Performance vs Nifty 50</span>
              </h2>
              <span className="text-[10px] text-slate-500 font-semibold">1W Return Trend</span>
            </div>

            <div className="h-[220px] w-full relative">
              <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={BENCHMARK_HISTORY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" />
                  <XAxis dataKey="day" stroke="#475569" fontSize={10} tickLine={false} />
                  <YAxis stroke="#475569" fontSize={10} domain={["auto", "auto"]} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0b0f19", borderColor: "#1e293b", color: "#f8fafc", borderRadius: 8 }}
                    labelStyle={{ fontWeight: "bold", fontSize: 11 }}
                    itemStyle={{ fontSize: 11 }}
                  />
                  
                  {/* Portfolio Return */}
                  <Line type="monotone" dataKey="portfolio" stroke="#6366f1" strokeWidth={1.5} name="My Portfolio" />
                  
                  {/* Benchmark Return */}
                  <Line type="monotone" dataKey="nifty" stroke="#475569" strokeWidth={1.2} strokeDasharray="3 3" name="Nifty 50" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Asset Allocation */}
          <div className="p-6 rounded-xl glass border border-slate-800/80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-indigo-400" />
                <span>Asset Allocation</span>
              </h2>
              <span className="text-[10px] text-slate-500 font-semibold">Asset Mix Shares</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center min-h-[220px]">
              <div className="h-[180px] w-[180px] relative shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {allocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legends list */}
              <div className="space-y-2">
                {allocationData.map((item, idx) => {
                  const percent = (item.value / portfolioValue) * 100;
                  return (
                    <div key={item.name} className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                      <div>
                        <span className="text-[10px] font-bold text-slate-300">{item.name}</span>
                        <span className="text-[9px] text-slate-500 font-medium block">
                          ₹{item.value.toLocaleString("en-IN", { maximumFractionDigits: 0 })} ({percent.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* ACTIVE HOLDINGS TABLE */}
        <div className="p-6 rounded-xl glass border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
              <span>Active Holdings</span>
            </h2>
            <span className="text-[10px] text-slate-500 font-semibold">{holdings.length} stocks owned</span>
          </div>

          {hasHoldings ? (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/80 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 px-3">Symbol</th>
                    <th className="py-2.5 px-3 text-right">Quantity</th>
                    <th className="py-2.5 px-3 text-right">Avg Buy Price</th>
                    <th className="py-2.5 px-3 text-right">Current Price</th>
                    <th className="py-2.5 px-3 text-right">Total Invested</th>
                    <th className="py-2.5 px-3 text-right">Current Value</th>
                    <th className="py-2.5 px-3 text-right">P&L Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {holdings.map((h) => {
                    const cost = h.qty * h.avgPrice;
                    const val = h.qty * h.currentPrice;
                    const pnl = val - cost;
                    const pnlPercent = (pnl / cost) * 100;
                    return (
                      <tr key={h.symbol} className="hover:bg-slate-900/10">
                        <td className="py-3 px-3">
                          <Link href={`/stocks/${h.symbol}`} className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-[10px] font-bold text-slate-350 hover:border-indigo-500 transition-colors">
                            {h.symbol}
                          </Link>
                        </td>
                        <td className="py-3 px-3 text-right font-semibold text-slate-300">{h.qty}</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-400">₹{h.avgPrice.toFixed(2)}</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-400">₹{h.currentPrice.toFixed(2)}</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-400">₹{cost.toLocaleString("en-IN")}</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-300 font-bold">₹{val.toLocaleString("en-IN")}</td>
                        <td className={`py-3 px-3 text-right font-mono font-bold ${pnl >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                          {pnl >= 0 ? "+" : ""}₹{pnl.toLocaleString("en-IN", { minimumFractionDigits: 2 })} ({pnlPercent.toFixed(2)}%)
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-10">
              <span className="text-xs text-slate-500">Your virtual portfolio is currently empty. Open paper trading to place orders.</span>
            </div>
          )}
        </div>

        {/* HISTORIC TRANSACTION LOGS */}
        <div className="p-6 rounded-xl glass border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <History className="w-4 h-4 text-indigo-400" />
              <span>Transaction History Log</span>
            </h2>
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-2">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex justify-between items-center py-2 px-3 border border-slate-900/60 bg-slate-950/20 rounded-lg hover:border-slate-850/80 transition-colors">
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                    tx.type === "BUY" ? "bg-emerald-500/10 text-emerald-450 border border-emerald-500/20" : "bg-rose-500/10 text-rose-455 border border-rose-500/20"
                  }`}>
                    {tx.type}
                  </span>
                  <div>
                    <span className="text-xs font-bold text-slate-350">{tx.symbol}</span>
                    <span className="text-[10px] text-slate-500 font-medium block">{tx.timestamp}</span>
                  </div>
                </div>

                <div className="text-right text-xs">
                  <span className="font-semibold text-slate-300">{tx.qty} shares</span>
                  <span className="text-[10px] text-slate-500 font-mono block">@ ₹{tx.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
