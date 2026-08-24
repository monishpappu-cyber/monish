"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  ArrowRight, 
  Database, 
  Cpu, 
  BarChart3, 
  MessageSquareCode, 
  ShieldCheck, 
  Clock,
  Play
} from "lucide-react";

// Mock data for SHAP factors on landing page
const SHAP_FACTORS = [
  { name: "14-Day RSI Momentum", value: 85, isPositive: true, description: "RSI indicating strong upward momentum support" },
  { name: "EMA-50 / EMA-200 Crossover", value: 72, isPositive: true, description: "Golden Cross formation confirmed on daily timeframe" },
  { name: "News Sentiment Score (FinBERT)", value: 65, isPositive: true, description: "Overwhelmingly positive coverage in mainstream financial press" },
  { name: "Historical Seasonality", value: -38, isPositive: false, description: "Historically weaker performance in the current fiscal quarter" },
  { name: "Implied Volatility (VIX Index)", value: -20, isPositive: false, description: "Slight rise in overall market uncertainty factors" }
];

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position for scroll interactions
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Hero chart expand & card merge properties
  const chartWidth = useTransform(scrollYProgress, [0, 0.15], ["70%", "100%"]);
  const cardsXOffsetLeft = useTransform(scrollYProgress, [0, 0.15], ["-50px", "0px"]);
  const cardsXOffsetRight = useTransform(scrollYProgress, [0, 0.15], ["50px", "0px"]);
  const cardsOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0.4]);

  // Phase pipeline indexes (Section 2)
  const [pipelineIndex, setPipelineIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setPipelineIndex((prev) => (prev + 1) % 6);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const pipelineSteps = [
    { name: "Market Data", desc: "Aggregating raw order books & ticks", icon: Database, color: "text-blue-400" },
    { name: "Technical Analysis", desc: "Evaluating momentum, volumes, and levels", icon: TrendingUp, color: "text-indigo-400" },
    { name: "Fundamentals Data", desc: "Analyzing balance sheets and income reports", icon: BarChart3, color: "text-teal-400" },
    { name: "News Sentiment", desc: "NLP text categorization via FinBERT models", icon: MessageSquareCode, color: "text-emerald-400" },
    { name: "Machine Learning", desc: "XGBoost forecasting outcome probabilities", icon: Cpu, color: "text-purple-400" },
    { name: "Risk Assessment", desc: "Calculating Value-at-Risk (VaR) & Beta", icon: ShieldCheck, color: "text-rose-400" }
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#07090e] overflow-hidden text-slate-100 grid-bg">
      {/* Background glow animations */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full glow-gradient opacity-40 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] rounded-full glow-gradient opacity-30 pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-6 max-w-3xl z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>NEXUS Market Intelligence Platform v1.0</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            Understand the Market. <br />
            <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
              Ask the AI.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            An intelligent stock-market research platform combining technical indicators, balance sheet fundamentals, financial news NLP, and explainable AI metrics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all duration-200"
            >
              <span>Explore Market</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ai"
              className="w-full sm:w-auto px-8 py-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold flex items-center justify-center gap-2 hover:bg-slate-800/60 transition-all"
            >
              <MessageSquareCode className="w-4.5 h-4.5 text-indigo-400" />
              <span>Ask NEXUS AI</span>
            </Link>
          </motion.div>
        </div>

        {/* HERO VISUALIZATION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative w-full max-w-4xl mt-16 aspect-[16/9] border border-slate-800/80 bg-[#0d1222]/40 rounded-xl overflow-hidden shadow-2xl backdrop-blur-sm"
        >
          {/* Subtle Grid overlay */}
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

          {/* Floating Data Card Left */}
          <motion.div
            style={{ x: cardsXOffsetLeft, opacity: cardsOpacity }}
            className="absolute top-[15%] left-[5%] z-20 glass-card p-3 rounded-lg border-slate-800/60 max-w-[200px]"
          >
            <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">TCS OUTLOOK</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-bold text-slate-200">78% Positive</span>
              <span className="text-[10px] text-emerald-500 font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded">High Prob</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1.5">Momentum & News sentiment align upwards.</p>
          </motion.div>

          {/* Floating Data Card Right */}
          <motion.div
            style={{ x: cardsXOffsetRight, opacity: cardsOpacity }}
            className="absolute bottom-[20%] right-[5%] z-20 glass-card p-3 rounded-lg border-slate-800/60 max-w-[200px]"
          >
            <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">SYSTEM HEALTH</div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-300">Model Active</span>
            </div>
            <div className="text-[9px] text-slate-500 mt-1">RAG Data synced 2m ago</div>
          </motion.div>

          {/* Interactive Chart Line Visual */}
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <motion.div style={{ width: chartWidth }} className="h-full relative flex items-end">
              <svg className="w-full h-[65%] overflow-visible text-indigo-500" viewBox="0 0 100 30" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(99, 102, 241, 0.4)" />
                    <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
                  </linearGradient>
                </defs>
                {/* Area under line */}
                <path
                  d="M0,30 L0,22 L10,18 L20,25 L35,12 L50,19 L65,7 L80,12 L90,3 L100,5 L100,30 Z"
                  fill="url(#gradient)"
                />
                {/* Glowing Line */}
                <motion.path
                  d="M0,22 L0,22 L10,18 L20,25 L35,12 L50,19 L65,7 L80,12 L90,3 L100,5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                {/* Points on Line */}
                <circle cx="35" cy="12" r="0.6" className="fill-indigo-400 animate-pulse" />
                <circle cx="65" cy="7" r="0.6" className="fill-sky-400 animate-pulse" />
                <circle cx="90" cy="3" r="0.6" className="fill-emerald-400 animate-pulse" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* STORY SECTION 1: DATA VOLUME */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-slate-900/60">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Markets generate massive, noisy data streams.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Every second, order books update, corporate filings are released, news headlines break, and prices fluctuate. Finding patterns in this noise is beyond manual analysis.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono">
              <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-md text-blue-400">100M+ Daily Ticks</span>
              <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-md text-teal-400">Thousands of Filings</span>
              <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-md text-purple-400">Real-time Sentiment Stream</span>
            </div>
          </div>

          {/* Scrolling data particle display */}
          <div className="h-[280px] border border-slate-800/80 bg-[#0d1222]/30 rounded-xl overflow-hidden relative flex flex-col justify-center px-6">
            <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
            <div className="space-y-3 font-mono text-[10px] text-slate-500 overflow-hidden select-none">
              <motion.div animate={{ y: [-20, -100] }} transition={{ repeat: Infinity, duration: 8, ease: "linear" }} className="space-y-2">
                <div className="flex justify-between border-b border-slate-900 pb-1"><span>[SYS] RAW DATA PACKET RECV</span><span className="text-indigo-400">RELIANCE L1 TICK: ₹2450.25 | VOL: 4200</span></div>
                <div className="flex justify-between border-b border-slate-900 pb-1"><span>[NLP] INGESTING API NEWS FEED</span><span className="text-emerald-400">SENTIMENT BADGE: POSITIVE (0.86)</span></div>
                <div className="flex justify-between border-b border-slate-900 pb-1"><span>[MATH] CALCULATING EXP AVERAGE</span><span className="text-blue-400">EMA-200 SLOPE: +0.024 (BULLISH)</span></div>
                <div className="flex justify-between border-b border-slate-900 pb-1"><span>[FILING] PARSING ANNUAL 10-K REPORT</span><span className="text-teal-400">DEBT-TO-EQUITY RATIO DETECTED: 0.42</span></div>
                <div className="flex justify-between border-b border-slate-900 pb-1"><span>[ML] OUTLOOK ENGINE COMPILATION</span><span className="text-purple-400">ESTIMATED PROBABILITY UPDATING...</span></div>
                <div className="flex justify-between border-b border-slate-900 pb-1"><span>[SYS] RAW DATA PACKET RECV</span><span className="text-indigo-400">TCS L1 TICK: ₹4120.50 | VOL: 1800</span></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY SECTION 2: INTELLIGENCE PIPELINE */}
      <section className="py-24 bg-slate-950/40 border-t border-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">NEXUS turns raw data into structural insight.</h2>
            <p className="text-slate-400">We pipeline market data through six core intelligence engines to construct a unified view of every asset.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pipelineSteps.map((step, idx) => {
              const IconComp = step.icon;
              const isActive = pipelineIndex === idx;
              return (
                <div
                  key={step.name}
                  className={`p-6 rounded-xl border transition-all duration-300 text-left relative overflow-hidden ${
                    isActive
                      ? "bg-slate-900/80 border-indigo-500/40 shadow-indigo-900/10 shadow-lg scale-[1.02]"
                      : "bg-[#0d1222]/30 border-slate-800/60"
                  }`}
                >
                  {isActive && (
                    <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-bl-full pointer-events-none flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
                    </div>
                  )}
                  <IconComp className={`w-8 h-8 ${step.color} mb-4`} />
                  <h3 className="text-lg font-bold text-slate-200">{step.name}</h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STORY SECTION 3: CONVERSATIONAL ASSISTANT */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-slate-900/60">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Animated chat window */}
          <div className="border border-slate-800/80 bg-[#0d1222]/60 rounded-xl overflow-hidden shadow-2xl flex flex-col">
            <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-900 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-xs font-bold tracking-wide text-slate-300">NEXUS AI Analyst</span>
            </div>
            
            <div className="p-4 space-y-4 text-sm font-sans min-h-[220px] flex flex-col justify-end">
              {/* User Msg */}
              <div className="flex justify-end">
                <div className="bg-indigo-600/90 text-white rounded-lg px-4 py-2 max-w-[85%] rounded-br-none shadow-md">
                  Why is TCS showing strong positive momentum today?
                </div>
              </div>

              {/* Bot Msg */}
              <div className="flex justify-start">
                <div className="bg-slate-900 border border-slate-850 rounded-lg px-4 py-3 max-w-[85%] rounded-bl-none text-slate-200 leading-relaxed relative">
                  <div className="text-[10px] text-indigo-400 font-semibold mb-1 flex items-center gap-1">
                    <Cpu className="w-3 h-3" />
                    ANALYZING SIGNAL MATRIX
                  </div>
                  TCS is showing strong momentum (+1.25%) due to its recent EMA golden cross and a 12% rise in sector volume. Additionally, FinBERT NLP models show news sentiment has improved to +0.63 following strong earnings forecasts.
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ask the market anything.</h2>
            <p className="text-slate-400 leading-relaxed">
              Query corporate fundamentals, test pricing hypotheses, and request comparative evaluations. NEXUS AI understands financial context, parsing documents and indicators to give you cited, logical assessments.
            </p>
            <Link
              href="/ai"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-bold group"
            >
              <span>Launch AI Workspace</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* STORY SECTION 4: EXPLAINABLE AI */}
      <section className="py-24 bg-slate-950/40 border-t border-slate-900/60">
        <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">See WHY the model estimates outlooks.</h2>
            <p className="text-slate-400">
              No black boxes. We calculate SHAP (SHapley Additive exPlanations) values to tell you exactly how much weight the model placed on each technical, fundamental, or news-derived factor.
            </p>
          </div>

          {/* Interactive SHAP Bars */}
          <div className="border border-slate-850 bg-[#0d1222]/50 p-6 rounded-xl space-y-5 shadow-xl backdrop-blur-sm">
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-900 pb-2">
              <span className="font-semibold uppercase tracking-wider">Model Factors</span>
              <span className="font-semibold uppercase tracking-wider">SHAP Importance Score</span>
            </div>

            <div className="space-y-4">
              {SHAP_FACTORS.map((factor) => (
                <div key={factor.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-300">{factor.name}</span>
                    <span className={`font-mono font-semibold ${factor.isPositive ? "text-emerald-500" : "text-rose-500"}`}>
                      {factor.isPositive ? "+" : ""}{factor.value}%
                    </span>
                  </div>
                  
                  {/* Visual bar */}
                  <div className="h-2 w-full bg-slate-900 rounded overflow-hidden flex">
                    {factor.isPositive ? (
                      <>
                        <div className="w-[50%] bg-transparent" />
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${factor.value / 2}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-emerald-500"
                        />
                      </>
                    ) : (
                      <>
                        <div className="w-[50%] flex justify-end">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.abs(factor.value) / 2}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-rose-500"
                          />
                        </div>
                        <div className="w-[50%] bg-transparent" />
                      </>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500">{factor.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STORY SECTION 5: BACKTESTING */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-slate-900/60">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Test strategy logic before trading.</h2>
            <p className="text-slate-400 leading-relaxed">
              Backtest logic using historical candlestick arrays. Analyze performance statistics including Max Drawdown, Sharpe Ratio, and CAGR relative to basic Buy & Hold strategies. Avoid look-ahead bias and build rules you trust.
            </p>
            <div className="flex gap-4">
              <Link
                href="/backtesting"
                className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 font-semibold text-sm flex items-center gap-1.5 shadow shadow-indigo-600/10 transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Simulate Strategy</span>
              </Link>
            </div>
          </div>

          {/* Mini comparison chart */}
          <div className="border border-slate-800/80 bg-[#0d1222]/40 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between aspect-[4/3] shadow-lg">
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
            
            {/* Headers */}
            <div className="flex justify-between items-start z-10">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Backtest Result</span>
                <h4 className="text-sm font-bold text-slate-200 mt-0.5">RSI Momentum Crossover</h4>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-emerald-500 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded">
                  +184.2% Return
                </span>
                <div className="text-[10px] text-slate-500 mt-1">vs Buy & Hold: +112%</div>
              </div>
            </div>

            {/* Backtest Line Chart Graphic */}
            <div className="h-[60%] w-full relative flex items-end">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                {/* Buy and hold benchmark line (grey/dotted) */}
                <path
                  d="M0,35 Q25,32 50,22 T100,18"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="0.6"
                  strokeDasharray="2,2"
                />
                
                {/* Strategy line (indigo/solid) */}
                <motion.path
                  d="M0,35 C15,36 30,22 45,28 C60,18 75,5 100,2"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="1.2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: "easeOut" }}
                />
              </svg>
            </div>

            {/* Strategy Legends */}
            <div className="flex justify-between items-center text-[10px] text-slate-500 z-10 border-t border-slate-900 pt-2">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-0.5 bg-indigo-500" />
                <span>Strategy</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-0.5 bg-slate-500 border-dashed" />
                <span>Buy & Hold</span>
              </div>
              <div>Win Rate: 68%</div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-32 px-4 text-center space-y-8 max-w-4xl mx-auto border-t border-slate-900">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Learn. Analyze. Simulate.
        </h2>
        <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Open the terminal dashboard to explore real-time analytics, prompt the LLM, evaluate XGBoost metrics, and run virtual portfolio trades.
        </p>
        <div className="flex items-center justify-center gap-4 pt-2">
          <Link
            href="/dashboard"
            className="px-8 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all duration-200"
          >
            <span>Access Platform Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
