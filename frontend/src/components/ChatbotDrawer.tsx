"use client";

import React, { useState } from "react";
import { MessageSquareCode, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ChatInterface from "./ChatInterface";

export default function ChatbotDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-45">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 hover:scale-105 transition-all group"
          title="Ask NEXUS AI"
        >
          {/* Ring Glow */}
          <span className="absolute -inset-1 rounded-full bg-indigo-500/20 blur-md group-hover:bg-indigo-500/40 animate-pulse pointer-events-none" />
          
          {isOpen ? <X className="w-5 h-5 z-10" /> : <MessageSquareCode className="w-5 h-5 z-10" />}
        </button>
      </div>

      {/* Slide-out Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="fixed bottom-20 right-6 z-45 w-[330px] sm:w-[380px] h-[500px] shadow-2xl rounded-xl border border-slate-800 bg-[#07090e]/95 backdrop-blur-md overflow-hidden"
          >
            <ChatInterface isEmbedded={true} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
