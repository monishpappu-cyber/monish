"use client";

import { useState, useEffect } from "react";

export interface Holding {
  symbol: string;
  qty: number;
  avgPrice: number;
  currentPrice: number;
}

export interface Transaction {
  id: string;
  symbol: string;
  type: "BUY" | "SELL";
  qty: number;
  price: number;
  timestamp: string;
}

const INITIAL_HOLDINGS: Holding[] = [
  { symbol: "TCS", qty: 50, avgPrice: 4020.00, currentPrice: 4120.50 },
  { symbol: "INFY", qty: 100, avgPrice: 1850.00, currentPrice: 1890.10 }
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: "tx-1", symbol: "TCS", type: "BUY", qty: 50, price: 4020.00, timestamp: "2026-08-20 10:15" },
  { id: "tx-2", symbol: "INFY", type: "BUY", qty: 100, price: 1850.00, timestamp: "2026-08-21 11:30" }
];

export function usePortfolio() {
  const [cash, setCash] = useState<number>(1000000);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // Sync token helper
  const getAuthHeaders = () => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("nexus_token");
      if (token) {
        return {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        };
      }
    }
    return null;
  };

  const loadData = async () => {
    const headers = getAuthHeaders();
    if (headers) {
      try {
        const portRes = await fetch("/api/portfolio", { headers });
        const txRes = await fetch("/api/portfolio/transactions", { headers });
        
        if (portRes.ok && txRes.ok) {
          const portData = await portRes.json();
          const txData = await txRes.json();
          
          setCash(portData.cash_balance);
          // Convert response structure to hook structure
          setHoldings(portData.holdings.map((h: any) => ({
            symbol: h.symbol,
            qty: h.qty,
            avgPrice: h.avg_buy_price,
            currentPrice: h.symbol === "TCS" ? 4120.50 : h.symbol === "RELIANCE" ? 2450.25 : h.avg_buy_price
          })));
          setTransactions(txData.map((t: any) => ({
            id: t.id,
            symbol: t.symbol,
            type: t.type as "BUY" | "SELL",
            qty: t.qty,
            price: t.price,
            timestamp: t.timestamp
          })));
          setLoading(false);
          return;
        }
      } catch (error) {
        // Fallback silently to localStorage load on failure
      }
    }

    // LocalStorage Fallback
    const savedCash = localStorage.getItem("nexus_portfolio_cash");
    const savedHoldings = localStorage.getItem("nexus_portfolio_holdings");
    const savedTransactions = localStorage.getItem("nexus_portfolio_transactions");

    if (savedCash) setCash(parseFloat(savedCash));
    else {
      setCash(586000); // 1,000,000 - (50 * 4020) - (100 * 1850) = 5,86,000
      localStorage.setItem("nexus_portfolio_cash", "586000");
    }

    if (savedHoldings) setHoldings(JSON.parse(savedHoldings));
    else {
      setHoldings(INITIAL_HOLDINGS);
      localStorage.setItem("nexus_portfolio_holdings", JSON.stringify(INITIAL_HOLDINGS));
    }

    if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
    else {
      setTransactions(INITIAL_TRANSACTIONS);
      localStorage.setItem("nexus_portfolio_transactions", JSON.stringify(INITIAL_TRANSACTIONS));
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveToStorage = (newCash: number, newHoldings: Holding[], newTransactions: Transaction[]) => {
    setCash(newCash);
    setHoldings(newHoldings);
    setTransactions(newTransactions);
    localStorage.setItem("nexus_portfolio_cash", newCash.toString());
    localStorage.setItem("nexus_portfolio_holdings", JSON.stringify(newHoldings));
    localStorage.setItem("nexus_portfolio_transactions", JSON.stringify(newTransactions));
  };

  const buyStock = async (symbol: string, qty: number, price: number): Promise<{ success: boolean; message: string }> => {
    const headers = getAuthHeaders();
    if (headers) {
      try {
        const response = await fetch("/api/portfolio/buy", {
          method: "POST",
          headers,
          body: JSON.stringify({ symbol, qty, price, transaction_type: "BUY" })
        });
        if (response.ok) {
          await loadData(); // Reload from database
          return { success: true, message: `Successfully bought ${qty} shares of ${symbol}!` };
        } else {
          const err = await response.json();
          return { success: false, message: err.detail || "Transaction failed." };
        }
      } catch (error) {
        // Fallback to local
      }
    }

    // Local Storage Buy Logic
    const totalCost = qty * price;
    if (cash < totalCost) {
      return { success: false, message: `Insufficient cash. Required: ₹${totalCost.toLocaleString()}, Available: ₹${cash.toLocaleString()}` };
    }

    const nextCash = cash - totalCost;
    let nextHoldings = [...holdings];
    const existingIdx = holdings.findIndex((h) => h.symbol === symbol);

    if (existingIdx >= 0) {
      const existing = holdings[existingIdx];
      const newQty = existing.qty + qty;
      const newAvgPrice = (existing.qty * existing.avgPrice + totalCost) / newQty;
      nextHoldings[existingIdx] = {
        ...existing,
        qty: newQty,
        avgPrice: parseFloat(newAvgPrice.toFixed(2)),
        currentPrice: price
      };
    } else {
      nextHoldings.push({
        symbol,
        qty,
        avgPrice: price,
        currentPrice: price
      });
    }

    const newTx: Transaction = {
      id: "tx-" + Date.now(),
      symbol,
      type: "BUY",
      qty,
      price,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16)
    };

    const nextTransactions = [newTx, ...transactions];
    saveToStorage(nextCash, nextHoldings, nextTransactions);
    return { success: true, message: `Successfully bought ${qty} shares of ${symbol}!` };
  };

  const sellStock = async (symbol: string, qty: number, price: number): Promise<{ success: boolean; message: string }> => {
    const headers = getAuthHeaders();
    if (headers) {
      try {
        const response = await fetch("/api/portfolio/sell", {
          method: "POST",
          headers,
          body: JSON.stringify({ symbol, qty, price, transaction_type: "SELL" })
        });
        if (response.ok) {
          await loadData();
          return { success: true, message: `Successfully sold ${qty} shares of ${symbol}!` };
        } else {
          const err = await response.json();
          return { success: false, message: err.detail || "Transaction failed." };
        }
      } catch (error) {
        // Fallback to local
      }
    }

    // Local Storage Sell Logic
    const existingIdx = holdings.findIndex((h) => h.symbol === symbol);
    if (existingIdx < 0 || holdings[existingIdx].qty < qty) {
      return { success: false, message: `Insufficient shares. You own ${existingIdx >= 0 ? holdings[existingIdx].qty : 0} shares of ${symbol}` };
    }

    const existing = holdings[existingIdx];
    const totalCredit = qty * price;
    const nextCash = cash + totalCredit;
    let nextHoldings = [...holdings];

    if (existing.qty === qty) {
      nextHoldings.splice(existingIdx, 1);
    } else {
      nextHoldings[existingIdx] = {
        ...existing,
        qty: existing.qty - qty,
        currentPrice: price
      };
    }

    const newTx: Transaction = {
      id: "tx-" + Date.now(),
      symbol,
      type: "SELL",
      qty,
      price,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16)
    };

    const nextTransactions = [newTx, ...transactions];
    saveToStorage(nextCash, nextHoldings, nextTransactions);
    return { success: true, message: `Successfully sold ${qty} shares of ${symbol}!` };
  };

  // Calculate totals
  const investedValue = holdings.reduce((sum, h) => sum + h.qty * h.avgPrice, 0);
  const currentValue = holdings.reduce((sum, h) => sum + h.qty * h.currentPrice, 0);
  const portfolioValue = cash + currentValue;
  const totalReturn = portfolioValue - 1000000;
  const totalReturnPercent = (totalReturn / 1000000) * 100;
  const dailyPnL = holdings.reduce((sum, h) => sum + h.qty * (h.currentPrice - h.avgPrice), 0);

  return {
    cash,
    holdings,
    transactions,
    investedValue,
    currentValue,
    portfolioValue,
    totalReturn,
    totalReturnPercent,
    dailyPnL,
    loading,
    buyStock,
    sellStock
  };
}
