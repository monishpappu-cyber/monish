"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { 
  Send, 
  Sparkles, 
  User, 
  Cpu, 
  ShieldAlert, 
  ArrowRight, 
  RotateCcw,
  BookOpen
} from "lucide-react";
import { getStockDetail } from "@/lib/mockData";
import { submitChat } from "@/lib/api";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  isDisclaimer?: boolean;
  citations?: string[];
}

const SUGGESTED_PROMPTS = [
  { text: "Why is this stock moving?", category: "momentum" },
  { text: "Compare TCS with INFY", category: "compare" },
  { text: "What are the major risks?", category: "risk" },
  { text: "Explain RSI indicator", category: "education" }
];

export default function ChatInterface({ isEmbedded = false }: { isEmbedded?: boolean }) {
  const pathname = usePathname();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Hello! I am NEXUS AI, your stock research decision-support assistant. How can I help you analyze the markets today?",
      isDisclaimer: false
    }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  // Extract contextual stock symbol if user is on stock detail page
  const getContextSymbol = () => {
    const parts = pathname.split("/");
    if (parts[1] === "stocks" && parts[2]) {
      return parts[2].toUpperCase();
    }
    return null;
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend
    };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsThinking(true);

    // 1. Try to query the API first
    const symbol = getContextSymbol();
    const apiResult = await submitChat(textToSend, nextMessages, symbol);
    if (apiResult && apiResult.text) {
      setIsThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: "ai",
          text: apiResult.text,
          citations: apiResult.citations
        }
      ]);
      return;
    }

    // 2. Fallback to local simulated logic
    setTimeout(() => {
      let aiText = "";
      let citations: string[] = [];
      const lowerText = textToSend.toLowerCase();
      const activeSymbol = symbol || "TCS";

      // 1. Safety intercept check (direct advice questions)
      if (lowerText.includes("buy") || lowerText.includes("sell") || lowerText.includes("guaranteed profit") || lowerText.includes("invest in")) {
        aiText = `As an AI research platform, I cannot provide direct buy or sell recommendations, or promise guaranteed returns. Investment decisions require evaluation of individual risk tolerances. 
        
        However, I can share that our machine learning models estimate a ${activeSymbol === "TCS" ? "72% probability of positive return" : "54% probability of neutral consolidation"} for ${activeSymbol} over the next 10 trading sessions, heavily backed by moving average momentum. Please review our technical and fundamental modules before taking any trade.`;
        citations = ["XGBoost Outlook Model v1", "NSE Technical Indices Feed"];
      }
      // 2. Momentum Query
      else if (lowerText.includes("why") && lowerText.includes("moving") || lowerText.includes("momentum")) {
        const detail = getStockDetail(activeSymbol);
        aiText = `Based on current indicator matrices, ${activeSymbol} (${detail.name}) is trading at ₹${detail.price} (${detail.changePercent}% today). 
        
        The primary momentum catalysts are:
        1. Technicals: ${detail.technicals.macdStatus} and RSI resting at ${detail.technicals.rsi}.
        2. Sentiment: Composite news sentiment score is positive at +${detail.sentiment.compositeScore}, led by recent deals.`;
        citations = [`${activeSymbol} News Sentiment Matrix`, "Technical Indicator Feed"];
      }
      // 3. Comparison Query
      else if (lowerText.includes("compare") || lowerText.includes("vs")) {
        aiText = `Comparing Tata Consultancy Services (TCS) and Infosys (INFY):
        
        • Price & Momentum: TCS is trading at ₹4,120.50 (+1.25%), showing stronger consolidation support. INFY is trading at ₹1,890.10 (+2.40%), reflecting higher immediate volume expansion.
        • Fundamental Score: TCS scores 78/100 (leveraging 48% Return on Equity) vs INFY at 75/100.
        • AI Score: TCS registers 82/100 vs INFY at 78/100.
        
        In summary, TCS offers lower systematic volatility (Beta: 0.72) compared to INFY, making it defensive, while INFY shows higher momentum spikes.`;
        citations = ["Company Financial Summary Reports", "Nifty IT Index Ticker"];
      }
      // 4. Risks Query
      else if (lowerText.includes("risk") || lowerText.includes("danger") || lowerText.includes("vulnerab")) {
        const detail = getStockDetail(activeSymbol);
        aiText = `For ${activeSymbol}, the calculated systematic volatility (Beta) is ${detail.risk.beta}, classifying it under a ${detail.risk.rating} Risk rating. 
        
        Key risk factors detected by our RAG document parser include:
        ${detail.risk.factors.map((f, i) => `${i + 1}. ${f}`).join("\n")}
        
        Value at Risk (VaR) estimates a potential daily dispersion threshold of ${detail.risk.varValue} under standard market conditions.`;
        citations = [`${activeSymbol} Risk Assessment Matrix`, "SEC/NSE Annual Filings Parser"];
      }
      // 5. Indicator education
      else if (lowerText.includes("rsi") || lowerText.includes("relative strength")) {
        aiText = `The Relative Strength Index (RSI) is a momentum oscillator that measures the speed and change of price movements, ranging from 0 to 100. 
        
        • Traditional interpretation: Values above 70 indicate an asset is overbought (potentially overvalued/due for pullback). Values below 30 indicate oversold (potentially undervalued/due for rebound).
        • NEXUS Model Context: Rather than using fixed 30/70 thresholds, our XGBoost classifier treats RSI as a continuous variable integrated with EMA slopes to evaluate continuation probability.`;
        citations = ["Investopedia Financial Education Lib", "Quantitative Market Indicators Text"];
      }
      // Default generic reply
      else {
        aiText = `I have logged your request. I can parse fundamentals, explain risk scores, compare symbols (TCS vs INFY), or clarify indicator logic (RSI/MACD) for any stock. 
        
        Could you please specify which stock ticker or technical logic you would like to explore next?`;
      }

      setIsThinking(false);
      
      // Add AI response message
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          text: aiText,
          citations: citations.length > 0 ? citations : undefined
        }
      ]);
    }, 1200);
  };

  return (
    <div className={`flex flex-col h-full bg-[#0b0f19]/40 rounded-xl border border-slate-800/80 overflow-hidden ${isEmbedded ? "" : "min-h-[500px]"}`}>
      {/* Chat Header */}
      <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-900 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-indigo-650/15 p-1.5 rounded-lg border border-indigo-500/20 text-indigo-400">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs font-extrabold text-slate-200">NEXUS Chat Assistant</h3>
            {getContextSymbol() && (
              <span className="text-[9px] text-slate-500 font-bold block mt-0.5">
                CONTEXT ACTIVE: {getContextSymbol()}
              </span>
            )}
          </div>
        </div>

        <button 
          onClick={() => setMessages([{ id: "welcome", sender: "ai", text: "Welcome back! What stock analytics can we research now?" }])}
          className="p-1.5 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-350 transition-colors"
          title="Reset chat history"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Messages body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px]">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className="flex gap-2 max-w-[85%] items-start">
              {msg.sender === "ai" && (
                <div className="w-7 h-7 rounded-lg border border-slate-800 bg-slate-950 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <Cpu className="w-3.5 h-3.5" />
                </div>
              )}
              
              <div className="space-y-1.5">
                <div className={`p-3 rounded-lg text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-indigo-600 text-white rounded-tr-none shadow shadow-indigo-600/10"
                    : "bg-[#0d1222]/80 border border-slate-850 text-slate-200 rounded-tl-none"
                }`}>
                  {msg.sender === "ai" && msg.text.includes("cannot provide direct buy") && (
                    <div className="flex items-center gap-1.5 text-amber-400 font-bold mb-2 pb-1 border-b border-slate-900 text-[10px]">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      FINANCIAL COMPLIANCE FILTER ACTIVE
                    </div>
                  )}
                  
                  {/* Render multi-line paragraphs */}
                  {msg.text.split("\n").map((para, i) => (
                    <p key={i} className={para.trim() ? "mt-1.5 first:mt-0" : "h-2"} style={{ whiteSpace: "pre-line" }}>
                      {para}
                    </p>
                  ))}
                </div>

                {/* Citations Indicator */}
                {msg.citations && (
                  <div className="flex items-center flex-wrap gap-1.5 pl-1.5">
                    <span className="text-[8px] text-slate-500 font-semibold uppercase flex items-center gap-0.5">
                      <BookOpen className="w-2.5 h-2.5" />
                      Sources:
                    </span>
                    {msg.citations.map((cit, idx) => (
                      <span key={idx} className="bg-slate-900 border border-slate-850 px-1.5 py-0.5 rounded text-[8px] text-slate-400 font-medium">
                        {cit}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex justify-start">
            <div className="flex gap-2 max-w-[85%] items-start">
              <div className="w-7 h-7 rounded-lg border border-slate-800 bg-slate-950 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                <Cpu className="w-3.5 h-3.5 animate-spin" />
              </div>
              <div className="p-3 bg-slate-900/40 border border-slate-850/60 rounded-lg rounded-tl-none flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts grid */}
      {messages.length === 1 && (
        <div className="px-4 py-2 border-t border-slate-900/60 bg-slate-950/20">
          <div className="text-[9px] text-slate-500 font-semibold uppercase mb-1.5">Suggested Queries</div>
          <div className="grid grid-cols-2 gap-1.5">
            {SUGGESTED_PROMPTS.map((prompt) => {
              const label = getContextSymbol() && prompt.text === "Why is this stock moving?" 
                ? `Why is ${getContextSymbol()} moving?` 
                : prompt.text;
              return (
                <button
                  key={prompt.text}
                  onClick={() => handleSend(label)}
                  className="p-2 border border-slate-850 hover:border-slate-800 rounded-lg text-left hover:bg-slate-900/40 text-[10px] text-slate-350 hover:text-indigo-400 transition-all flex items-center justify-between group"
                >
                  <span className="truncate">{label}</span>
                  <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-indigo-400 transition-colors shrink-0 ml-1" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Input box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-3 bg-slate-950/60 border-t border-slate-900 flex gap-2"
      >
        <input
          type="text"
          className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none placeholder-slate-500 focus:border-indigo-500/50 transition-colors"
          placeholder="Ask NEXUS AI anything about the stock market..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isThinking}
        />
        <button
          type="submit"
          disabled={!input.trim() || isThinking}
          className="p-2 rounded-lg bg-indigo-650 hover:bg-indigo-600 text-white font-semibold flex items-center justify-center shrink-0 transition-colors disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
