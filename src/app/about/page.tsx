"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, Users, Sparkles, Cpu, GitFork, ShieldCheck, ArrowRight, BrainCircuit, MessageSquareCode } from "lucide-react";

export default function AboutPage() {
  const agents = [
    {
      icon: <Users className="w-6 h-6 text-green-400" />,
      name: "Past Self Agent",
      role: "Baseline Profile Synthesis",
      desc: "Establishes your behavioral baseline. By evaluating your past risk tolerance, historical regrets, and decision-making habits, this agent ensures simulation projections remain anchored in your actual behavioral truth rather than idealized versions of yourself.",
      metric: "Semantic Anchor",
      color: "border-green-500/20 bg-green-500/[0.01]",
      hoverGlow: "group-hover:border-green-500/30 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]"
    },
    {
      icon: <Compass className="w-6 h-6 text-cyber-cyan" />,
      name: "Present Self Agent",
      role: "Contextual Constraint Modeler",
      desc: "Captures your active state. This agent models your current financial requirements, immediate stress levels, active relationships, and core life objectives to evaluate the real-world friction and opportunities present in this exact moment.",
      metric: "Constraint Mesh",
      color: "border-cyber-cyan/20 bg-cyber-cyan/[0.01]",
      hoverGlow: "group-hover:border-cyber-cyan/30 group-hover:shadow-[0_0_20px_rgba(0,242,254,0.1)]"
    },
    {
      icon: <GitFork className="w-6 h-6 text-cyber-purple" />,
      name: "Future Self Simulator",
      role: "Quantum Trajectory Projection",
      desc: "Generates the branching timelines. It projects the long-term impact of your choices through recursive simulation paths, evaluating how decision branches evolve over 1, 5, and 10 years when combined with external market and life factors.",
      metric: "Monte Carlo Engine",
      color: "border-cyber-purple/20 bg-cyber-purple/[0.01]",
      hoverGlow: "group-hover:border-cyber-purple/30 group-hover:shadow-[0_0_20px_rgba(155,81,224,0.1)]"
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-cyber-pink" />,
      name: "Regret Engine",
      role: "Counterfactual Analytics Core",
      desc: "Calculates the Regret Index. By measuring the disparity between the realized outcomes of one timeline and the missed opportunities of other parallel paths, the engine mathematically determines which path minimizes looking-back sorrow.",
      metric: "Counterfactual Core",
      color: "border-cyber-pink/20 bg-cyber-pink/[0.01]",
      hoverGlow: "group-hover:border-cyber-pink/30 group-hover:shadow-[0_0_20px_rgba(255,0,127,0.1)]"
    }
  ];

  return (
    <div className="relative min-h-screen py-16">
      {/* Background glow gradient */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-cyber-cyan/5 to-cyber-purple/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-gray-400 mb-6"
          >
            <Cpu className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
            <span>Agent Architecture Ledger</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-white tracking-tight"
          >
            Behind the Simulation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed"
          >
            Chronos AI uses a coordinate network of specialized agents to model futures. Rather than using simple predictive matrices, we execute counterfactual debate to find your path of least regret.
          </motion.p>
        </div>

        {/* 4 Agent Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {agents.map((agent, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-panel border rounded-3xl p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden ${agent.color} ${agent.hoverGlow}`}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-white/20 transition-colors">
                    {agent.icon}
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                    {agent.metric}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-white/90">
                  {agent.name}
                </h3>
                <span className="text-xs font-semibold text-cyber-cyan uppercase tracking-wider block mb-4">
                  {agent.role}
                </span>
                
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {agent.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-500 font-mono">
                <span>AGENT_STATUS: OPTIMIZED</span>
                <span>THREAD: 0{idx + 1}_ACTIVE</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Methodology diagram/infobox */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel rounded-3xl p-8 border border-white/10 relative overflow-hidden"
        >
          {/* Background decoration grid */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center relative z-10">
            <div className="lg:col-span-2">
              <span className="text-xs font-semibold text-cyber-cyan uppercase tracking-wider">Methodology</span>
              <h2 className="text-2xl font-bold text-white mt-1 mb-4">The Mathematics of Regret Minimization</h2>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                Regret is defined as the utility delta between what you chose and the best alternative you could have chosen. The Regret Engine calculates this value across hundreds of scenarios for each decision path.
              </p>
              <p className="text-sm text-gray-400 leading-relaxed">
                By modeling your past patterns (via the Past Self Agent) and current circumstances (via the Present Self Agent), we can predict with extreme accuracy how your future self will weigh emotional and economic outcomes.
              </p>
            </div>
            
            <div className="bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-gray-400">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>Protocol Verification</span>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-gray-500">Inputs Analyzed:</span>
                  <span className="text-white">Cognitive Weights</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-gray-500">Process Method:</span>
                  <span className="text-white">Debated Consensus</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-gray-500">Optimization Goal:</span>
                  <span className="text-cyber-cyan font-bold">Min(Regret Score)</span>
                </div>
              </div>
              <Link
                href="/simulator"
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold text-black bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-lg hover:from-white hover:to-cyber-cyan transition-all duration-300 font-bold group"
              >
                Launch Simulation
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
