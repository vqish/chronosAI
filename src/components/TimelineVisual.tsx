"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Heart, Flame, Sparkles, TrendingUp, AlertTriangle } from "lucide-react";

interface Milestone {
  year: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}

export default function TimelineVisual() {
  const [activeTimeline, setActiveTimeline] = useState<"A" | "B" | "C">("B");
  const [hoveredNode, setHoveredNode] = useState<{ id: string; x: number; y: number; data: Milestone } | null>(null);

  const timelines = {
    A: {
      name: "The Risk-Averse Haven (Regret Score: 18%)",
      color: "from-green-400 to-emerald-500",
      accentColor: "#10b981",
      path: "M 100,200 C 250,200 250,100 400,100 C 550,100 650,100 800,100",
      milestones: [
        { year: "Year 1", title: "Stable Transition", desc: "Minimal disruption, consistent structure, standard routines.", icon: <Briefcase className="w-4 h-4" />, color: "text-green-400" },
        { year: "Year 5", title: "Predictable Growth", desc: "Gradual progression, steady accumulation, low volatility.", icon: <TrendingUp className="w-4 h-4" />, color: "text-green-400" },
        { year: "Year 10", title: "The Comfort Zone Trap", desc: "Financial security attained, but lingering sense of 'what if?'.", icon: <AlertTriangle className="w-4 h-4" />, color: "text-emerald-400" },
      ]
    },
    B: {
      name: "The Bold Expedition (Regret Score: 45%)",
      color: "from-cyber-cyan to-cyber-blue",
      accentColor: "#00f2fe",
      path: "M 100,200 C 250,200 350,200 500,200 C 650,200 700,200 800,200",
      milestones: [
        { year: "Year 1", title: "High-Beta Launch", desc: "Intense execution phase, steep learning curve, high stress.", icon: <Flame className="w-4 h-4" />, color: "text-cyber-cyan" },
        { year: "Year 5", title: "Peak Exposure", desc: "Maximum growth velocity, massive scale, substantial burnout risk.", icon: <TrendingUp className="w-4 h-4" />, color: "text-cyber-cyan" },
        { year: "Year 10", title: "Dominant Position", desc: "High industry influence, strong wealth generation, personal trade-offs.", icon: <Sparkles className="w-4 h-4" />, color: "text-cyber-blue" },
      ]
    },
    C: {
      name: "The Unorthodox Pivot (Regret Score: 12%)",
      color: "from-cyber-purple to-cyber-pink",
      accentColor: "#9b51e0",
      path: "M 100,200 C 250,200 250,300 400,300 C 550,300 650,300 800,300",
      milestones: [
        { year: "Year 1", title: "Creative Rebellion", desc: "Ditching standard metrics, designing custom lifestyle, trial phase.", icon: <Sparkles className="w-4 h-4" />, color: "text-cyber-purple" },
        { year: "Year 5", title: "Autonomous Leverage", desc: "Self-sustaining assets, flexible hours, deep creative alignment.", icon: <Heart className="w-4 h-4" />, color: "text-cyber-pink" },
        { year: "Year 10", title: "Mastery & Freedom", desc: "True time-sovereignty, minimal regret, highly personalized impact.", icon: <Sparkles className="w-4 h-4" />, color: "text-cyber-pink" },
      ]
    }
  };

  const pathVariants = {
    hidden: { pathLength: 0 },
    visible: {
      pathLength: 1,
      transition: { duration: 2, ease: "easeInOut" as const }
    }
  };

  return (
    <div className="w-full glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-glow-radial pointer-events-none" />

      {/* Control Buttons */}
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4 relative z-10">
        <div>
          <h3 className="text-lg font-semibold text-white tracking-wide flex items-center">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan mr-2 animate-pulse" />
            Decision Branching Visualization
          </h3>
          <p className="text-xs text-gray-400 mt-1">Select a timeline path to simulate the trajectory details</p>
        </div>
        <div className="flex items-center space-x-2 bg-black/40 p-1 rounded-xl border border-white/5">
          {(["A", "B", "C"] as const).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTimeline(key)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 ${
                activeTimeline === key
                  ? `bg-gradient-to-r ${timelines[key].color} text-black font-bold shadow-[0_0_12px_rgba(0,242,254,0.3)]`
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Future {key}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas for Timeline */}
      <div className="w-full overflow-x-auto no-scrollbar relative z-10 py-6 min-w-[750px]">
        <svg viewBox="0 0 900 400" className="w-full h-auto overflow-visible select-none">
          {/* Main branching SVG paths */}
          {Object.entries(timelines).map(([key, t]) => {
            const isSelected = activeTimeline === key;
            return (
              <g key={key}>
                {/* Background Shadow line */}
                <path
                  d={t.path}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.03)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Active Colored path */}
                <motion.path
                  d={t.path}
                  fill="none"
                  stroke={isSelected ? `url(#gradient-${key})` : "rgba(255, 255, 255, 0.08)"}
                  strokeWidth={isSelected ? "4" : "2"}
                  strokeLinecap="round"
                  initial="hidden"
                  animate="visible"
                  variants={pathVariants}
                />
                
                {/* Gradient Definitions */}
                <defs>
                  <linearGradient id={`gradient-${key}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00f2fe" />
                    <stop offset="100%" stopColor={key === "A" ? "#10b981" : key === "B" ? "#0984e3" : "#ff007f"} />
                  </linearGradient>
                </defs>
              </g>
            );
          })}

          {/* Core Decision Point (Start Node) */}
          <g transform="translate(100, 200)">
            <motion.circle
              r="12"
              fill="#030014"
              stroke="#00f2fe"
              strokeWidth="3"
              className="cursor-pointer"
              whileHover={{ scale: 1.2 }}
            />
            <circle r="4" fill="#00f2fe" className="animate-ping" />
            <circle r="4" fill="#00f2fe" />
            <text y="-24" textAnchor="middle" fill="#fff" className="text-[11px] font-bold tracking-wider">
              DECISION POINT
            </text>
          </g>

          {/* Render Timeline Milestone Nodes */}
          {Object.entries(timelines).map(([tKey, t]) => {
            const isSelected = activeTimeline === tKey;
            
            // X positions mapping for milestones
            const xPositions = [350, 600, 800];
            
            // Function to compute Y position along the bezier curve
            // A: comfort (curve goes up to y=100)
            // B: bold (straight line at y=200)
            // C: unorthodox (curve goes down to y=300)
            const getY = (index: number) => {
              if (tKey === "A") return 100;
              if (tKey === "B") return 200;
              return 300;
            };

            return t.milestones.map((m, idx) => {
              const cx = xPositions[idx];
              const cy = getY(idx);
              const nodeId = `${tKey}-${idx}`;

              return (
                <g key={nodeId} transform={`translate(${cx}, ${cy})`}>
                  {/* Outer pulsating ring for selected/hovered nodes */}
                  {isSelected && (
                    <motion.circle
                      r="16"
                      fill="none"
                      stroke={t.accentColor}
                      strokeWidth="1.5"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ repeat: Infinity, duration: 2, delay: idx * 0.4 }}
                    />
                  )}

                  {/* Inner interactive node */}
                  <motion.circle
                    r="8"
                    fill={isSelected ? t.accentColor : "#0d0a28"}
                    stroke={isSelected ? "#fff" : "rgba(255,255,255,0.2)"}
                    strokeWidth="2"
                    className="cursor-pointer"
                    whileHover={{ scale: 1.4 }}
                    onMouseEnter={(e) => setHoveredNode({
                      id: nodeId,
                      x: cx,
                      y: cy,
                      data: m
                    })}
                    onMouseLeave={() => setHoveredNode(null)}
                  />

                  {/* Milestone Label */}
                  <text
                    y="-15"
                    textAnchor="middle"
                    fill={isSelected ? "#fff" : "rgba(255,255,255,0.5)"}
                    className="text-[10px] font-bold"
                  >
                    {m.year}
                  </text>
                </g>
              );
            });
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        <AnimatePresence>
          {hoveredNode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="absolute pointer-events-none z-30 w-64 bg-black/95 border border-white/20 rounded-xl p-4 shadow-2xl backdrop-blur-xl"
              style={{
                left: `${(hoveredNode.x / 900) * 100}%`,
                top: `${(hoveredNode.y / 400) * 100 + 10}%`,
                transform: "translate(-50%, 0)",
              }}
            >
              <div className="flex items-center space-x-2 mb-1.5">
                <span className={`p-1 bg-white/5 rounded-md ${hoveredNode.data.color}`}>
                  {hoveredNode.data.icon}
                </span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{hoveredNode.data.year}</span>
              </div>
              <h4 className="text-sm font-semibold text-white mb-1">{hoveredNode.data.title}</h4>
              <p className="text-xs text-gray-300 leading-relaxed">{hoveredNode.data.desc}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Selected Timeline Card Summary */}
      <motion.div
        key={activeTimeline}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-6 p-5 rounded-xl bg-white/5 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <span className="text-xs font-semibold text-cyber-cyan uppercase tracking-wider">Active Projection Path</span>
          <h4 className="text-lg font-bold text-white mt-0.5">{timelines[activeTimeline].name}</h4>
          <p className="text-sm text-gray-400 mt-1 max-w-xl">
            This timeline represents the outcomes of decision paths simulated by the Chronos Agent Network. Explore each node above to see crucial trade-offs.
          </p>
        </div>
        <div className="flex -space-x-2 overflow-hidden items-center shrink-0">
          <div className="w-8 h-8 rounded-full border border-white/10 bg-cyber-purple/20 flex items-center justify-center text-xs text-cyber-cyan font-bold" title="Past Self Agent">P</div>
          <div className="w-8 h-8 rounded-full border border-white/10 bg-cyber-cyan/20 flex items-center justify-center text-xs text-cyber-purple font-bold" title="Present Self Agent">PR</div>
          <div className="w-8 h-8 rounded-full border border-white/10 bg-cyber-pink/20 flex items-center justify-center text-xs text-cyber-pink font-bold" title="Future Simulator">FS</div>
          <span className="text-xs text-gray-400 ml-3">Multi-Agent Certified</span>
        </div>
      </motion.div>
    </div>
  );
}
