import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chronos AI: Decision Intelligence Beyond Prediction",
  description: "AI that simulates the consequences of your decisions, calculating regret scores to help you make life's biggest choices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans relative overflow-x-hidden">
        {/* Subtle grid lines background overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none -z-10" />
        
        {/* Global glowing gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
        <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />

        <Navbar />
        
        <main className="flex-grow pt-16 relative z-10">
          {children}
        </main>

        <footer className="glass-panel border-t border-white/5 py-8 mt-auto relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold tracking-wider bg-gradient-to-r from-cyber-cyan to-cyber-purple bg-clip-text text-transparent">
                CHRONOS AI
              </span>
              <span className="text-xs text-gray-500">| Decision Intelligence Engine v1.0.0</span>
            </div>
            <div className="flex space-x-6 text-xs text-gray-400">
              <span className="hover:text-white cursor-pointer transition-colors">Security Protocol</span>
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Ledger</span>
              <span className="hover:text-white cursor-pointer transition-colors">System Status</span>
            </div>
            <p className="text-[10px] text-gray-600">
              &copy; {new Date().getFullYear()} Chronos AI. Powered by Multi-Agent Simulation.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

