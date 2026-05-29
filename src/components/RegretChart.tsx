"use client";

import React from "react";
import { motion } from "framer-motion";
import { Info, HelpCircle } from "lucide-react";

interface RegretChartProps {
  scores: {
    A: number;
    B: number;
    C: number;
  };
  labels?: {
    A: string;
    B: string;
    C: string;
  };
}

export default function RegretChart({ scores, labels }: RegretChartProps) {
  const chartData = [
    {
      id: "A",
      name: labels?.A || "Future A: Risk-Averse",
      score: scores.A,
      color: "from-green-400 to-emerald-500",
      accent: "#10b981",
      glow: "shadow-[0_0_15px_rgba(16,185,129,0.3)]",
    },
    {
      id: "B",
      name: labels?.B || "Future B: Bold Expedition",
      score: scores.B,
      color: "from-cyber-cyan to-cyber-blue",
      accent: "#00f2fe",
      glow: "shadow-[0_0_15px_rgba(0,242,254,0.3)]",
    },
    {
      id: "C",
      name: labels?.C || "Future C: Unorthodox Pivot",
      score: scores.C,
      color: "from-cyber-purple to-cyber-pink",
      accent: "#9b51e0",
      glow: "shadow-[0_0_15px_rgba(155,81,224,0.3)]",
    },
  ];

  // Circle properties for radial gauge
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 1. Bar Chart Comparison */}
      <div className="lg:col-span-2 glass-panel rounded-2xl p-6 border border-white/10 relative overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white tracking-wide flex items-center">
              Regret Score Comparison
            </h3>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
              Psychological Index
            </span>
          </div>
          <p className="text-xs text-gray-400 mb-6">
            Regret Scores calculate the likelihood of look-back dissatisfaction based on missed opportunities, relational trade-offs, and stress levels. Lower is better.
          </p>
        </div>

        {/* Bar Visuals */}
        <div className="space-y-6">
          {chartData.map((data, idx) => {
            const strokeDashoffset = circumference - (data.score / 100) * circumference;
            return (
              <div key={data.id} className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-gray-300">{data.name}</span>
                  <span className="text-white font-bold">{data.score}%</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${data.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${data.score}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: idx * 0.2 }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend / Tip */}
        <div className="mt-6 flex items-start space-x-2 text-[11px] text-gray-400 bg-white/5 p-3 rounded-lg border border-white/5">
          <Info className="w-4 h-4 text-cyber-cyan shrink-0 mt-0.5" />
          <p>
            Scenarios with regret scores below 20% represent highly optimized alignments with your personal core values.
          </p>
        </div>
      </div>

      {/* 2. Donut/Radial Gauges */}
      <div className="glass-panel rounded-2xl p-6 border border-white/10 relative overflow-hidden flex flex-col items-center justify-between">
        <div className="w-full flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-white tracking-wide">
            Optimal Path Analysis
          </h3>
          <HelpCircle className="w-4 h-4 text-gray-400" />
        </div>

        {/* Interactive Radial Gauge for Best Scenario */}
        {(() => {
          // Find scenario with lowest regret score
          const bestScenario = [...chartData].sort((a, b) => a.score - b.score)[0];
          const strokeDashoffset = circumference - (bestScenario.score / 100) * circumference;

          return (
            <div className="flex flex-col items-center my-4 relative">
              {/* Radial Circle */}
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Track circle */}
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="transparent"
                    stroke="rgba(255, 255, 255, 0.05)"
                    strokeWidth="8"
                  />
                  {/* Active progress circle */}
                  <motion.circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="transparent"
                    stroke={bestScenario.accent}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-white">{bestScenario.score}%</span>
                  <span className="text-[9px] uppercase tracking-wider text-gray-400">Regret Index</span>
                </div>
              </div>

              <div className="text-center mt-3">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Recommended Choice</span>
                <h4 className={`text-sm font-extrabold text-transparent bg-gradient-to-r ${bestScenario.color} bg-clip-text mt-0.5`}>
                  {bestScenario.name.split(":")[0]}
                </h4>
              </div>
            </div>
          );
        })()}

        {/* Small comparative summary footer */}
        <div className="w-full grid grid-cols-3 gap-2 text-center border-t border-white/5 pt-4">
          {chartData.map((data) => (
            <div key={data.id} className="flex flex-col items-center">
              <span className="text-[10px] text-gray-400">{data.id}</span>
              <span className={`text-xs font-bold mt-0.5 bg-gradient-to-r ${data.color} bg-clip-text text-transparent`}>
                {data.score}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
