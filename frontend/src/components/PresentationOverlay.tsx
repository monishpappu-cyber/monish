"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Play, Sliders, ChevronUp, ChevronDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface DemoSlide {
  label: string;
  route: string;
  action?: () => void;
  description: string;
}

export default function PresentationOverlay() {
  const [isActive, setIsActive] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // Watch for local storage changes to toggle visibility
  useEffect(() => {
    const checkState = () => {
      const saved = localStorage.getItem("nexus_presentation_mode");
      setIsActive(saved === "true");
    };
    checkState();
    window.addEventListener("storage", checkState);
    // Poll state periodically for robustness within tabs
    const interval = setInterval(checkState, 2000);

    return () => {
      window.removeEventListener("storage", checkState);
      clearInterval(interval);
    };
  }, []);

  if (!isActive) return null;

  const slides: DemoSlide[] = [
    { label: "1. Landing Intro", route: "/", description: "Showcase particle hero charts & scroll stories." },
    { label: "2. Market Dashboard", route: "/dashboard", description: "Display index tickers & sectors heatmap." },
    { label: "3. Search TCS", route: "/stocks/TCS", description: "Demonstrate dynamic stock detail tabs." },
    { label: "4. Explainable AI", route: "/stocks/TCS", description: "Show SHAP features and predictions probability." },
    { label: "5. Ask NEXUS AI", route: "/ai", description: "Prompt chat assistant with suggestions." },
    { label: "6. Run Backtest", route: "/backtesting", description: "Trigger RSI strategies on historical datasets." },
    { label: "7. Paper Trading", route: "/paper-trading", description: "Buy/sell mock stock & trigger confetti." },
    { label: "8. ML Metrics", route: "/settings", description: "Compare XGBoost, Random Forest accuracy stats." }
  ];

  const handleJump = (slide: DemoSlide) => {
    router.push(slide.route);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans">
      <div className="relative">
        
        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 hover:bg-slate-900 shadow-2xl hover:scale-102 transition-all"
        >
          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-wider">NEXUS Demo Controller</span>
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>

        {/* Console Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-14 left-0 w-[280px] bg-[#0b0f19]/95 border border-slate-800/80 rounded-xl p-3 shadow-2xl space-y-2 backdrop-blur-md max-h-[380px] overflow-y-auto"
            >
              <div className="border-b border-slate-900 pb-1.5 flex justify-between items-center">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wide">Presentation Workspace Jumps</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              
              <div className="space-y-1">
                {slides.map((slide) => (
                  <button
                    key={slide.label}
                    onClick={() => handleJump(slide)}
                    className="w-full text-left p-2 rounded-lg hover:bg-slate-900/80 hover:text-indigo-400 text-[10px] font-semibold text-slate-300 border border-transparent hover:border-slate-850 transition-all flex justify-between items-center group"
                  >
                    <div>
                      <div>{slide.label}</div>
                      <div className="text-[8px] text-slate-500 font-medium group-hover:text-slate-400 mt-0.5">{slide.description}</div>
                    </div>
                    <Play className="w-2.5 h-2.5 fill-current opacity-0 group-hover:opacity-100 text-indigo-400 transition-opacity shrink-0 ml-2" />
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-900 pt-1.5 text-[8px] text-slate-650 flex justify-between text-slate-500">
                <span>Ctrl/Cmd+K to search</span>
                <span>Demo Overlays</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
