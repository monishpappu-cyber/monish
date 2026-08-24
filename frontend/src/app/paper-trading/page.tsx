"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ArrowLeft, 
  Play,
  Wallet,
  Coins,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { usePortfolio } from "@/hooks/usePortfolio";

interface StockFeed {
  symbol: string;
  name: string;
  price: number;
}

const STOCK_FEEDS: StockFeed[] = [
  { symbol: "TCS", name: "Tata Consultancy Services Ltd", price: 4120.50 },
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", price: 2450.25 },
  { symbol: "INFY", name: "Infosys Limited", price: 1890.10 },
  { symbol: "HDFCBANK", name: "HDFC Bank Limited", price: 1610.80 },
  { symbol: "TATASTEEL", name: "Tata Steel Limited", price: 154.20 },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical", price: 1580.15 }
];

export default function PaperTradingWorkspace() {
  const { 
    cash, 
    holdings, 
    buyStock, 
    sellStock, 
    loading 
  } = usePortfolio();

  const [selectedSymbol, setSelectedSymbol] = useState<string>("TCS");
  const [orderType, setOrderType] = useState<"BUY" | "SELL">("BUY");
  const [qty, setQty] = useState<number>(10);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const selectedStock = STOCK_FEEDS.find((s) => s.symbol === selectedSymbol) || STOCK_FEEDS[0];
  const totalCost = qty * selectedStock.price;

  // Clear feedback messages on config change
  useEffect(() => {
    setErrorMsg(null);
    setSuccessMsg(null);
  }, [selectedSymbol, orderType, qty]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07090e] flex items-center justify-center text-slate-400">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-t-2 border-indigo-500 rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold">Synchronizing terminal feeds...</p>
        </div>
      </div>
    );
  }

  const handleTradeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (qty <= 0) {
      setErrorMsg("Quantity must be a positive integer.");
      return;
    }

    if (orderType === "BUY") {
      const res = await buyStock(selectedSymbol, qty, selectedStock.price);
      if (res.success) {
        setSuccessMsg(res.message);
        // Fire confetti celebration
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.65 },
          colors: ["#6366f1", "#10b981", "#38bdf8"]
        });
      } else {
        setErrorMsg(res.message);
      }
    } else {
      const res = await sellStock(selectedSymbol, qty, selectedStock.price);
      if (res.success) {
        setSuccessMsg(res.message);
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.65 },
          colors: ["#6366f1", "#10b981", "#38bdf8"]
        });
      } else {
        setErrorMsg(res.message);
      }
    }
  };

  const getOwnedShares = (sym: string) => {
    const owned = holdings.find((h) => h.symbol === sym);
    return owned ? owned.qty : 0;
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Navigation Link */}
        <Link href="/portfolio" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Portfolio Dashboard
        </Link>

        {/* Header Title */}
        <div className="border-b border-slate-900 pb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            NEXUS Virtual Trade Desk
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Virtual Trading Workspace</h1>
          <p className="text-sm text-slate-400 mt-1">
            Execute mock orders in real-time, test transaction limits, and manage your asset ledger.
          </p>
        </div>

        {/* MAIN BODY GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* COLUMN 1 & 2: ORDER TICKET (LEFT PANEL) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-xl glass border border-slate-800/80 space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
                  <Coins className="w-5 h-5 text-indigo-400" />
                  <span>Execution Ticket</span>
                </h3>
                <span className="text-[10px] text-slate-500 font-semibold">Virtual Order Execution</span>
              </div>

              {/* Order form */}
              <form onSubmit={handleTradeSubmit} className="space-y-5">
                
                {/* 1. Buy/Sell toggle */}
                <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-900">
                  <button
                    type="button"
                    onClick={() => setOrderType("BUY")}
                    className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all ${
                      orderType === "BUY" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    BUY ORDER
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType("SELL")}
                    className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all ${
                      orderType === "SELL" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    SELL ORDER
                  </button>
                </div>

                {/* 2. Stock Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Select Stock Symbol</label>
                  <select
                    value={selectedSymbol}
                    onChange={(e) => setSelectedSymbol(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-indigo-500/50"
                  >
                    {STOCK_FEEDS.map((s) => (
                      <option key={s.symbol} value={s.symbol}>
                        {s.symbol} — {s.name} (₹{s.price})
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. Quantity Input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                    <label>Quantity</label>
                    {orderType === "SELL" && (
                      <span>Owned: {getOwnedShares(selectedSymbol)} shares</span>
                    )}
                  </div>
                  <input
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-indigo-500/50"
                  />
                </div>

                {/* 4. Statistics Output Box */}
                <div className="border border-slate-900 rounded-lg p-4 bg-slate-950/40 space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-medium">Estimated Price per share</span>
                    <span className="font-mono font-bold text-slate-300">₹{selectedStock.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-slate-900/60 pb-2">
                    <span className="text-slate-500 font-medium">Available Virtual Cash</span>
                    <span className="font-mono font-bold text-indigo-400">₹{cash.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-xs pt-1">
                    <span className="text-slate-400 font-bold">Total Order Value</span>
                    <span className="font-mono font-extrabold text-slate-100">
                      ₹{totalCost.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Messages feed */}
                {successMsg && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}
                {errorMsg && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  className={`w-full py-3 rounded-lg text-xs font-semibold text-white shadow-lg transition-all duration-200 ${
                    orderType === "BUY"
                      ? "bg-emerald-650 hover:bg-emerald-600 shadow-emerald-950/20"
                      : "bg-rose-650 hover:bg-rose-600 shadow-rose-950/20"
                  }`}
                >
                  Confirm {orderType} Order (Virtual Cash)
                </button>

              </form>

            </div>
          </div>

          {/* COLUMN 3: PORTFOLIO WIDGETS (RIGHT PANEL) */}
          <div className="space-y-6">
            
            {/* Widget 1: Balance summary card */}
            <div className="p-5 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/5 rounded-bl-full pointer-events-none" />
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wide">
                <Wallet className="w-4 h-4 text-indigo-400" />
                <span>Brokerage Accounts</span>
              </h4>
              <div className="space-y-2">
                <div>
                  <span className="text-[9px] text-slate-500 font-semibold uppercase">Total Portfolio Valuation</span>
                  <div className="text-base font-extrabold text-slate-300">
                    ₹{cash.toLocaleString("en-IN", { minimumFractionDigits: 0 })}
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed border-t border-slate-900 pt-2">
                  Paper trading simulates execution parameters within custom buffers, and coordinates changes instantly with your portfolio valuation ledger.
                </p>
              </div>
            </div>

            {/* Widget 2: Owned Holdings reminder */}
            <div className="p-5 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wide">
                <Coins className="w-4 h-4 text-indigo-400" />
                <span>My Active Holdings</span>
              </h4>
              <div className="space-y-2">
                {holdings.length > 0 ? (
                  holdings.map((h) => (
                    <div key={h.symbol} className="flex justify-between items-center text-xs py-1.5 border-b border-slate-900/60 last:border-b-0">
                      <span className="font-bold text-slate-350">{h.symbol}</span>
                      <span className="font-semibold text-slate-400">{h.qty} shares owned</span>
                    </div>
                  ))
                ) : (
                  <span className="text-[10px] text-slate-500">You do not own any stocks yet. Place a BUY order first.</span>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
