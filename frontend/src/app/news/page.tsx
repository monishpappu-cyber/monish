"use client";

import React from "react";
import { Sparkles, Brain, Newspaper, TrendingUp, ShieldCheck, Heart } from "lucide-react";
import { getStockDetail } from "@/lib/mockData";

export default function NewsSentimentHub() {
  const tcsDetail = getStockDetail("TCS");
  const relDetail = getStockDetail("RELIANCE");

  const newsFeeds = [
    ...tcsDetail.sentiment.articles,
    ...relDetail.sentiment.articles
  ];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title Block */}
        <div className="border-b border-slate-900 pb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            NEXUS Market Intelligence
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Financial News Sentiment Hub</h1>
          <p className="text-sm text-slate-400 mt-1">
            Browse natural-language summaries, news indicators, and composite sentiment analytics.
          </p>
        </div>

        {/* DOUBLE COLUMN: AI DAILY SUMMARY + RECENT ARTICLES FEED */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* AI SUMMARY CARD (LEFT 2 COLUMNS) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-xl glass border border-indigo-500/20 bg-indigo-500/5 relative overflow-hidden space-y-4">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-bl-full pointer-events-none" />
              
              <div className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-indigo-400 animate-pulse" />
                <div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Today's Market Summary</span>
                  <h3 className="text-sm font-bold text-indigo-400 uppercase">AI-Generated Intelligence Brief</h3>
                </div>
              </div>

              <div className="space-y-3.5 text-xs text-slate-300 leading-relaxed pt-2">
                <p>
                  <strong>Market Trend:</strong> The Nifty 50 closed positive (+0.75%), rebounding from early support levels at 24,200. IT and Auto sectors acted as prime catalysts, whereas refining margin contractions held back energy indexes.
                </p>
                <p>
                  <strong>Major Movers:</strong> Tata Motors surged +3.80% following bullish sales disclosures. Infosys climbed +2.40% on deal renewals. Conversely, capital expenditure cycles weighed on Mahindra & Mahindra (-1.20%).
                </p>
                <p>
                  <strong>Macro News Analysis:</strong> The RAG document parser identifies focus points on North American IT budget revisions. NLP analysis of corporate transcripts reveals improving contract velocity in financial services domains.
                </p>
                <p>
                  <strong>System Risk Signals:</strong> Macro systematic Beta remains balanced. Value-at-Risk limits register normal thresholds, suggesting structural consolidation without immediate systematic stress vectors.
                </p>
              </div>

              <div className="border-t border-slate-900/60 pt-3 text-[9px] text-slate-550 flex justify-between items-center text-slate-550">
                <span>Ref: FinBERT Pipeline v2.4</span>
                <span>Generated 4m ago</span>
              </div>
            </div>

            {/* Ingested Articles Feed */}
            <div className="p-6 rounded-xl glass border border-slate-800/80 bg-slate-950/20 space-y-4">
              <div className="border-b border-slate-900 pb-3 flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-indigo-400" />
                <h3 className="text-sm font-bold text-slate-200">Ingested Headline Logs</h3>
              </div>

              <div className="space-y-4">
                {newsFeeds.map((art, i) => (
                  <div key={i} className="p-4 bg-slate-900/40 border border-slate-850/80 rounded-lg hover:border-slate-800 transition-colors space-y-2">
                    <div className="flex justify-between items-start gap-3">
                      <h4 className="text-xs font-bold text-slate-200 leading-relaxed">{art.headline}</h4>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        art.sentiment === "Positive" ? "bg-emerald-500/10 text-emerald-450" :
                        art.sentiment === "Negative" ? "bg-rose-500/10 text-rose-455" :
                        "bg-slate-850 text-slate-450"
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

          </div>

          {/* SENTIMENT GAUGES (RIGHT 1 COLUMN) */}
          <div className="space-y-6">
            
            {/* Sentiment breakdown */}
            <div className="p-5 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-4">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wide border-b border-slate-900 pb-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                <span>Sector Sentiment Indices</span>
              </h4>
              <div className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-350">IT / Technology</span>
                    <span className="text-emerald-400 font-bold">+0.72</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[86%]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-350">Automobile</span>
                    <span className="text-emerald-400 font-bold">+0.64</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[82%]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-350">Banking & Finance</span>
                    <span className="text-slate-400 font-bold">+0.12</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-550 w-[56%]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-350">Energy / Refining</span>
                    <span className="text-rose-455 font-bold">-0.32</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-[34%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance guidelines */}
            <div className="p-5 border border-slate-800/80 bg-[#0d1222]/30 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4 text-emerald-450" />
                <span>Sentiment Methodology</span>
              </h4>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Raw texts are parsed from major financial publications, normalized, and categorized using custom FinBERT model weights. Sentiment scores fall between -1 (extreme negative) and +1 (extreme positive).
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
