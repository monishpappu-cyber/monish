"use client";

import React from "react";
import ChatInterface from "@/components/ChatInterface";
import { Sparkles, HelpCircle, ShieldCheck, BookOpen, Cpu } from "lucide-react";

export default function AiWorkspace() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Title Header */}
        <div className="border-b border-slate-900 pb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            NEXUS LLM Engine Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">AI Research Assistant</h1>
          <p className="text-sm text-slate-400 mt-1">
            Conduct advanced financial queries, retrieve indicator analysis, and request company risk profiles.
          </p>
        </div>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main Chat Interface (Takes 3 columns) */}
          <div className="lg:col-span-3 h-[600px]">
            <ChatInterface isEmbedded={false} />
          </div>

          {/* Reference Side Panel (Takes 1 column) */}
          <div className="space-y-6">
            
            {/* 1. Academic RAG Specifications */}
            <div className="p-5 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wide">
                <Cpu className="w-4 h-4 text-indigo-400" />
                <span>RAG Pipeline</span>
              </h4>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                NEXUS AI leverages Retrieval-Augmented Generation. Upon receiving a prompt:
              </p>
              <div className="space-y-2 text-[10px] text-slate-500 font-mono">
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold">1.</span>
                  <span>Extract intent & context tickers</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold">2.</span>
                  <span>Retrieve SQL database fundamentals</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold">3.</span>
                  <span>Fetch FinBERT news sentiment tags</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold">4.</span>
                  <span>Pass aggregated context to LLM</span>
                </div>
              </div>
            </div>

            {/* 2. Safety Guidelines */}
            <div className="p-5 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4 text-emerald-450" />
                <span>Safety Compliance</span>
              </h4>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                To comply with academic financial ethics, the assistant is restricted from generating concrete trade calls. It provides educational interpretations of indicators and model outputs.
              </p>
            </div>

            {/* 3. Educational Cheatsheet */}
            <div className="p-5 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wide">
                <BookOpen className="w-4 h-4 text-sky-400" />
                <span>Glossary Hints</span>
              </h4>
              <div className="space-y-2 text-[10px] text-slate-400">
                <div>
                  <span className="font-bold text-slate-350">RSI</span>
                  <p className="text-slate-500 mt-0.5">Momentum oscillator identifying overbought (&gt;70) or oversold (&lt;30) levels.</p>
                </div>
                <div>
                  <span className="font-bold text-slate-350">MACD</span>
                  <p className="text-slate-500 mt-0.5">Trend-following indicator showing the relationship between two EMAs.</p>
                </div>
                <div>
                  <span className="font-bold text-slate-350">Beta</span>
                  <p className="text-slate-500 mt-0.5">Volatility metric showing how responsive a stock is relative to Nifty 50.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
