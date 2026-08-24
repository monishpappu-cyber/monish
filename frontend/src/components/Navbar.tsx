"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Sun, Moon, Bell, User, Sparkles } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import SearchModal from "./SearchModal";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scrolling to add blurring
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor Ctrl+K to toggle Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Markets", href: "/market" },
    { name: "AI Analyst", href: "/ai" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Backtest", href: "/backtesting" }
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#07090e]/80 dark:bg-[#07090e]/80 light:bg-white/80 backdrop-blur-md border-b border-slate-800/40 dark:border-slate-800/40 light:border-slate-200/40 shadow-lg shadow-black/5"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="bg-gradient-to-tr from-indigo-500 to-sky-400 p-1.5 rounded-lg shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-400 via-indigo-200 to-sky-300 bg-clip-text text-transparent group-hover:opacity-95 transition-opacity">
                  NEXUS
                </span>
              </Link>
            </div>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(link.href)
                      ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/25"
                      : "text-slate-300 hover:bg-slate-800/40 hover:text-white border border-transparent"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right side items */}
            <div className="hidden md:flex items-center gap-2">
              {/* Search button with palette trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 hover:bg-slate-800/80 dark:hover:bg-slate-800/80 light:hover:bg-slate-200/80 text-slate-400 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-xs transition-all duration-150"
              >
                <Search className="w-4 h-4 text-slate-500" />
                <span>Search stocks...</span>
                <span className="bg-slate-800 border border-slate-700 px-1 py-0.5 rounded text-[10px] text-slate-400 font-mono">
                  ⌘K
                </span>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-slate-800/40 dark:hover:bg-slate-800/40 light:hover:bg-slate-200/80 text-slate-300 dark:text-slate-300 light:text-slate-600 transition-colors"
                title="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
              </button>

              {/* Notifications */}
              <button className="p-2 rounded-lg hover:bg-slate-800/40 dark:hover:bg-slate-800/40 light:hover:bg-slate-200/80 text-slate-300 dark:text-slate-300 light:text-slate-600 transition-colors relative">
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              </button>

              {/* Profile Link */}
              <Link
                href="/login"
                className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-lg hover:bg-slate-800/40 dark:hover:bg-slate-800/40 light:hover:bg-slate-200/80 text-slate-300 dark:text-slate-300 light:text-slate-600 border border-transparent transition-all"
              >
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800">Sign In</span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg hover:bg-slate-800/40 text-slate-300"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-slate-800/40 text-slate-300"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg hover:bg-slate-800/40 text-slate-300"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {isOpen && (
          <div className="md:hidden glass bg-[#07090e]/95 border-b border-slate-800">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-base font-semibold transition-colors ${
                    isActive(link.href)
                      ? "bg-indigo-500/10 text-indigo-400 border-l-2 border-indigo-500"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-slate-900 flex items-center justify-between px-3">
                <span className="text-sm font-semibold text-slate-400">Account Access</span>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-4 py-1.5 rounded-lg shadow-md transition-colors"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Dialog */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
