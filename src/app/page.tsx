"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GitFork, Activity, Cpu, Mail, ArrowRight, ShieldCheck, Zap, Database } from "lucide-react";
import TimelineVisual from "@/components/TimelineVisual";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const features = [
    {
      icon: <GitFork className="w-6 h-6 text-cyber-cyan" />,
      title: "Future Timeline Simulation",
      desc: "Model complex, multi-variable branches of your life or business. See the divergent impact on finance, career, and personal peace of mind.",
      tag: "Projections",
    },
    {
      icon: <Activity className="w-6 h-6 text-cyber-purple" />,
      title: "Regret Score Analysis",
      desc: "Our proprietary algorithm evaluates historical sentiment matrices to predict which choice you will look back on with the least disappointment.",
      tag: "Regret Engine v2.4",
    },
    {
      icon: <Cpu className="w-6 h-6 text-cyber-cyan" />,
      title: "Multi-Agent Intelligence",
      desc: "Three specialized agents (Past Self, Present Self, Future Simulator) negotiate and debate to ensure your projections are balanced and unbiased.",
      tag: "Agentic Mesh",
    },
    {
      icon: <Mail className="w-6 h-6 text-cyber-pink" />,
      title: "Future Self Letters",
      desc: "Read personalized letters synthesized from the perspectives of your projected future selves, offering wisdom back across the timeline.",
      tag: "Synthetic Recall",
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Background Hero Glow */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-cyber-cyan/10 to-cyber-purple/10 blur-[150px] pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-gray-400 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
          <span>Decision Intelligence Engine Active</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6"
        >
          <span className="bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple bg-clip-text text-transparent">
            Chronos AI
          </span>
          <br />
          <span className="text-white text-3xl sm:text-5xl lg:text-6xl font-bold mt-2 block">
            Decision Intelligence Beyond Prediction
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed mb-10"
        >
          AI that predicts the consequences of your decisions, not just the answers to your questions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <Link
            href="/simulator"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-black bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-xl hover:from-white hover:to-cyber-cyan transition-all duration-300 shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:shadow-[0_0_30px_rgba(0,242,254,0.7)] group"
          >
            Simulate My Future
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/about"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white glass-panel rounded-xl hover:bg-white/10 transition-colors"
          >
            How it Works
          </Link>
        </motion.div>

        {/* Floating statistics widgets for SaaS feel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16 p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm"
        >
          <div className="p-3 text-center border-r border-white/5 last:border-0">
            <div className="flex items-center justify-center space-x-1.5 text-gray-500 mb-1">
              <Zap className="w-3.5 h-3.5 text-cyber-cyan" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Compute Speed</span>
            </div>
            <span className="text-sm sm:text-base font-extrabold text-white">4.8 PetaFLOPS</span>
          </div>
          <div className="p-3 text-center border-r border-white/5 last:border-0">
            <div className="flex items-center justify-center space-x-1.5 text-gray-500 mb-1">
              <Database className="w-3.5 h-3.5 text-cyber-purple" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Simulated Runs</span>
            </div>
            <span className="text-sm sm:text-base font-extrabold text-white">8,421,950+</span>
          </div>
          <div className="p-3 text-center border-r border-white/5 last:border-0">
            <div className="flex items-center justify-center space-x-1.5 text-gray-500 mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Decision Ledger</span>
            </div>
            <span className="text-sm sm:text-base font-extrabold text-white">Cryptographic</span>
          </div>
          <div className="p-3 text-center last:border-0">
            <div className="flex items-center justify-center space-x-1.5 text-gray-500 mb-1">
              <Activity className="w-3.5 h-3.5 text-cyber-pink" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Regret Delta</span>
            </div>
            <span className="text-sm sm:text-base font-extrabold text-white">-40% Average</span>
          </div>
        </motion.div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold text-cyber-purple uppercase tracking-wider">Visual Simulation Interface</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">Multi-Path Trajectory Model</h2>
        </div>
        <TimelineVisual />
      </section>

      {/* Feature Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-cyber-cyan uppercase tracking-wider">System Architecture</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">Engineered to Decipher Tomorrow</h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-white/5 group relative overflow-hidden"
            >
              {/* Background gradient mask on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-cyan/5 to-cyber-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-cyber-cyan/30 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <span className="text-[10px] text-gray-500 tracking-wider font-bold uppercase bg-white/5 px-2 py-0.5 rounded">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyber-cyan transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  {feature.desc}
                </p>
              </div>
              
              <div className="flex items-center text-xs font-bold text-cyber-cyan opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span>Access API Protocol</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Pre-footer Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative glass-panel rounded-3xl p-8 sm:p-12 border border-white/10 text-center overflow-hidden">
          {/* Neon side glows */}
          <div className="absolute -left-16 -top-16 w-32 h-32 bg-cyber-cyan/20 blur-3xl rounded-full" />
          <div className="absolute -right-16 -bottom-16 w-32 h-32 bg-cyber-purple/20 blur-3xl rounded-full" />
          
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Simulate your next move.
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-gray-400 mb-8 leading-relaxed">
            Stop guessing the outcome. Run your choices through our multi-agent quantum regret network and unlock simulated time horizons.
          </p>
          <Link
            href="/simulator"
            className="inline-flex items-center px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-xl hover:from-white hover:to-cyber-cyan transition-all duration-300 shadow-[0_0_20px_rgba(0,242,254,0.4)] group"
          >
            Access Simulator
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
