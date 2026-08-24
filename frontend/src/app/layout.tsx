import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import ChatbotDrawer from "@/components/ChatbotDrawer";
import PresentationOverlay from "@/components/PresentationOverlay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NEXUS — AI Stock Market Intelligence",
  description: "An AI-powered stock market research and decision-support platform combining technical, fundamental, news sentiment, and risk analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider>
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <ChatbotDrawer />
          <PresentationOverlay />
          
          {/* Footer Disclaimer */}
          <footer className="border-t border-slate-900 bg-[#07090e] py-6 text-center text-xs text-slate-500">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                © {new Date().getFullYear()} NEXUS AI. Final Year Engineering Project.
              </div>
              <div className="flex gap-4 text-[10px] text-slate-600 font-medium">
                <span>Educational & Research Purposes Only</span>
                <span>•</span>
                <span>No Real Financial Commitments</span>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
