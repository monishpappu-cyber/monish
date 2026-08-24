"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  Eye,
  Trash2,
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { getStockDetail } from "@/lib/mockData";

export default function WatchlistWorkspace() {
  const [watchlist, setWatchlist] = useState<string[]>(["TCS", "RELIANCE", "INFY", "HDFCBANK"]);
  const [newSymbol, setNewSymbol] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const sym = newSymbol.toUpperCase().trim();
    if (!sym) return;

    if (watchlist.includes(sym)) {
      setFeedback("Symbol already in watchlist.");
      return;
    }

    setWatchlist((prev) => [...prev, sym]);
    setNewSymbol("");
    setFeedback(`Added ${sym} to watchlist!`);
    setTimeout(() => setFeedback(null), 2000);
  };

  const handleRemove = (sym: string) => {
    setWatchlist((prev) => prev.filter((s) => s !== sym));
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Block */}
        <div className="border-b border-slate-900 pb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            NEXUS Workspace Monitor
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">My Watchlist</h1>
          <p className="text-sm text-slate-400 mt-1">
            Monitor active tickers, daily indicators performance, and real-time AI Outlook assessments.
          </p>
        </div>

        {/* ADD SYMBOL CONTROL */}
        <div className="p-4 rounded-xl glass border border-slate-800/80 bg-slate-950/20 max-w-md">
          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              type="text"
              placeholder="Enter symbol (e.g. TATASTEEL)"
              value={newSymbol}
              onChange={(e) => setNewSymbol(e.target.value)}
              className="flex-grow bg-slate-900 border border-slate-850 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500/50 uppercase"
            />
            <button
              type="submit"
              className="bg-indigo-650 hover:bg-indigo-600 text-white font-semibold text-xs px-4 py-2 rounded-lg flex items-center gap-1 shrink-0 transition-colors"
            >
              <Plus className="w-4.5 h-4.5" />
              <span>Add Ticker</span>
            </button>
          </form>
          {feedback && <p className="text-[10px] text-indigo-400 font-semibold mt-2 px-1">{feedback}</p>}
        </div>

        {/* WATCHLIST GRID */}
        <div className="p-6 rounded-xl glass border border-slate-800/80 bg-slate-950/20 space-y-4">
          <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Eye className="w-4 h-4 text-indigo-400" />
              <span>Watchlist Monitor Grid</span>
            </h2>
            <span className="text-[10px] text-slate-500 font-semibold">{watchlist.length} items active</span>
          </div>

          {watchlist.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/80 text-slate-550 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 px-3">Symbol</th>
                    <th className="py-2.5 px-3 text-right">Price</th>
                    <th className="py-2.5 px-3 text-right">Change</th>
                    <th className="py-2.5 px-3 text-center">AI Outlook</th>
                    <th className="py-2.5 px-3 text-center">Risk Rating</th>
                    <th className="py-2.5 px-3 text-right">Sentiment</th>
                    <th className="py-2.5 px-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {watchlist.map((sym) => {
                    const detail = getStockDetail(sym);
                    const isPos = detail.change >= 0;
                    return (
                      <tr key={sym} className="hover:bg-slate-900/10">
                        <td className="py-3 px-3">
                          <Link href={`/stocks/${sym}`} className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-[10px] font-bold text-slate-350 hover:border-indigo-500 transition-colors">
                            {sym}
                          </Link>
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-slate-300">₹{detail.price.toLocaleString()}</td>
                        <td className={`py-3 px-3 text-right font-mono font-bold ${isPos ? "text-emerald-500" : "text-rose-500"}`}>
                          {isPos ? "+" : ""}{detail.changePercent}%
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-semibold ${
                            detail.outlook === "Positive" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-800 text-slate-400"
                          }`}>
                            {detail.outlook}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-bold text-slate-400">{detail.risk.rating}</td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-indigo-400">+{detail.sentiment.compositeScore}</td>
                        <td className="py-3 px-3 text-center">
                          <button
                            onClick={() => handleRemove(sym)}
                            className="p-1 rounded hover:bg-rose-500/10 text-slate-500 hover:text-rose-500 transition-colors"
                            title="Remove from watchlist"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-10">
              <span className="text-xs text-slate-500">Your watchlist monitor is empty. Enter symbols above to begin monitoring.</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
