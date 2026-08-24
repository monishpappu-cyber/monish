"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles, X, TrendingUp, TrendingDown } from "lucide-react";

interface SearchResult {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isPositive: boolean;
  outlook: string;
  sector: string;
}

const MOCK_STOCKS: SearchResult[] = [
  { symbol: "TCS", name: "Tata Consultancy Services", price: "₹4,120.50", change: "+1.25%", isPositive: true, outlook: "Strong Buy", sector: "Technology" },
  { symbol: "RELIANCE", name: "Reliance Industries", price: "₹2,450.25", change: "-0.85%", isPositive: false, outlook: "Neutral", sector: "Energy" },
  { symbol: "INFY", name: "Infosys Limited", price: "₹1,890.10", change: "+2.40%", isPositive: true, outlook: "Buy", sector: "Technology" },
  { symbol: "HDFCBANK", name: "HDFC Bank Limited", price: "₹1,610.80", change: "-0.15%", isPositive: false, outlook: "Neutral", sector: "Banking" },
  { symbol: "TATASTEEL", name: "Tata Steel Limited", price: "₹154.20", change: "+4.10%", isPositive: true, outlook: "Strong Buy", sector: "Metal" },
  { symbol: "ICICIBANK", name: "ICICI Bank Limited", price: "₹1,120.40", change: "+0.95%", isPositive: true, outlook: "Buy", sector: "Banking" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Limited", price: "₹1,420.30", change: "+1.80%", isPositive: true, outlook: "Buy", sector: "Telecom" },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical", price: "₹1,580.15", change: "-1.10%", isPositive: false, outlook: "Hold", sector: "Pharma" }
];

export default function SearchModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>(MOCK_STOCKS);
  const router = useRouter();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query) {
      setResults(MOCK_STOCKS.slice(0, 5));
    } else {
      const filtered = MOCK_STOCKS.filter(
        (stock) =>
          stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
          stock.name.toLowerCase().includes(query.toLowerCase()) ||
          stock.sector.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  const handleSelect = (symbol: string) => {
    router.push(`/stocks/${symbol}`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm transition-all duration-300">
      <div
        ref={modalRef}
        className="w-full max-w-2xl overflow-hidden glass-card bg-[#0b0f19]/95 border-slate-800 rounded-xl shadow-2xl transition-all duration-300 transform scale-100"
      >
        {/* Search Input Area */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800/80">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            className="w-full bg-transparent border-0 outline-none text-slate-100 placeholder-slate-400 text-base"
            placeholder="Search stocks, companies, sectors... (e.g. TCS, Banking)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[350px] overflow-y-auto p-2">
          {results.length > 0 ? (
            <div className="space-y-1">
              <div className="px-3 py-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {query ? "Search Results" : "Popular Stocks"}
              </div>
              {results.map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => handleSelect(stock.symbol)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left hover:bg-slate-800/50 transition-all duration-150 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-xs font-bold text-slate-300 group-hover:border-indigo-500/50 group-hover:text-indigo-400 transition-colors">
                      {stock.symbol}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-200 group-hover:text-slate-100">
                        {stock.name}
                      </div>
                      <div className="text-xs text-slate-500">{stock.sector}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <div className="text-sm font-semibold text-slate-200">
                        {stock.price}
                      </div>
                      <div
                        className={`text-xs flex items-center gap-0.5 justify-end font-medium ${
                          stock.isPositive ? "text-emerald-500" : "text-rose-500"
                        }`}
                      >
                        {stock.isPositive ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {stock.change}
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 px-2 py-1 rounded-full text-[10px] font-medium text-indigo-400">
                      <Sparkles className="w-2.5 h-2.5" />
                      {stock.outlook}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
              <Search className="w-8 h-8 text-slate-600 mb-2" />
              <div className="text-sm text-slate-400 font-medium">No results found for "{query}"</div>
              <div className="text-xs text-slate-600 mt-1">Try searching by stock ticker (TCS) or industry (Banking)</div>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="flex justify-between items-center px-4 py-2 bg-slate-950/60 border-t border-slate-900 text-[10px] text-slate-500">
          <div>
            Press <span className="bg-slate-800 border border-slate-700 px-1 py-0.5 rounded text-slate-400">ESC</span> to close
          </div>
          <div>
            NEXUS Decision Support Mock Data
          </div>
        </div>
      </div>
    </div>
  );
}
