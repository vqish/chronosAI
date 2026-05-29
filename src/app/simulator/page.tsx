"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, HelpCircle, Loader2, Sparkles, Cpu, ShieldAlert, ChevronRight } from "lucide-react";

export default function SimulatorPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    question: "",
    goal: "",
    risk: 5,
    horizon: "5 Years",
  });
  
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);

  const simulationSteps = [
    { text: "Spawning Past Self agent profile...", icon: <Cpu className="w-5 h-5 text-cyber-cyan" /> },
    { text: "Synthesizing Present Self context variables...", icon: <Compass className="w-5 h-5 text-cyber-purple" /> },
    { text: "Simulating 1,000 branching timelines...", icon: <Sparkles className="w-5 h-5 text-cyber-cyan" /> },
    { text: "Running Regret Engine algorithms...", icon: <ShieldAlert className="w-5 h-5 text-cyber-pink" /> },
    { text: "Finalizing Future Self synthetic letters...", icon: <Loader2 className="w-5 h-5 text-white animate-spin" /> },
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setSimulationStep((prev) => {
          if (prev >= simulationSteps.length - 1) {
            clearInterval(interval);
            // Save data to localStorage for the dashboard page to consume
            localStorage.setItem("chronos_simulation_input", JSON.stringify(formData));
            // Navigate to Dashboard
            router.push("/dashboard");
            return prev;
          }
          return prev + 1;
        });
      }, 900);
    }
    return () => clearInterval(interval);
  }, [isSimulating, formData, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      risk: parseInt(e.target.value, 10),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.age || !formData.question || !formData.goal) {
      alert("Please fill in all simulation parameters.");
      return;
    }
    setSimulationStep(0);
    setIsSimulating(true);
  };

  // Helper to color-code risk values
  const getRiskColor = (risk: number) => {
    if (risk <= 3) return "text-green-400";
    if (risk <= 7) return "text-cyber-cyan";
    return "text-cyber-pink";
  };

  return (
    <div className="relative min-h-screen py-12 flex items-center justify-center">
      {/* Background glow blobs */}
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-cyber-purple/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-cyber-cyan/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight flex items-center justify-center gap-2">
            <span className="bg-gradient-to-r from-cyber-cyan to-cyber-purple bg-clip-text text-transparent">
              Timeline Synthesizer
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-2 max-w-lg mx-auto">
            Input your parameters to initialize multi-agent simulation vectors and map outcomes.
          </p>
        </div>

        {/* Simulator Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple" />
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                  User Signature (Name)
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Mercer"
                  required
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan transition-colors"
                />
              </div>

              {/* Age */}
              <div className="space-y-2">
                <label htmlFor="age" className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Baseline Chronological Age
                </label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="e.g. 28"
                  min="1"
                  max="120"
                  required
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan transition-colors"
                />
              </div>
            </div>

            {/* Decision Question */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="question" className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Decision Matrix Question
                </label>
                <span className="text-[10px] text-gray-500 flex items-center">
                  Detail fosters accuracy <HelpCircle className="w-3.5 h-3.5 ml-1" />
                </span>
              </div>
              <textarea
                id="question"
                name="question"
                value={formData.question}
                onChange={handleChange}
                placeholder="e.g. Should I leave my stable corporate engineering job at Google to build an early-stage robotics startup, or stay for another 3 years to vest my stocks?"
                required
                rows={4}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan transition-colors resize-none leading-relaxed"
              />
            </div>

            {/* Primary Goal */}
            <div className="space-y-2">
              <label htmlFor="goal" className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                Primary Alignment Objective
              </label>
              <input
                type="text"
                id="goal"
                name="goal"
                value={formData.goal}
                onChange={handleChange}
                placeholder="e.g. Maximum creative freedom and capital upside"
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan transition-colors"
              />
            </div>

            {/* Slider and Dropdown Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {/* Risk Tolerance Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-gray-400">
                  <span>Risk Tolerance</span>
                  <span className={`font-black ${getRiskColor(formData.risk)}`}>
                    {formData.risk} / 10
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.risk}
                  onChange={handleSliderChange}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyber-cyan"
                />
                <div className="flex justify-between text-[10px] text-gray-600 font-semibold">
                  <span>Conservative</span>
                  <span>Moderate</span>
                  <span>Hyper-Risk</span>
                </div>
              </div>

              {/* Time Horizon Dropdown */}
              <div className="space-y-2">
                <label htmlFor="horizon" className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Simulation Time Horizon
                </label>
                <select
                  id="horizon"
                  name="horizon"
                  value={formData.horizon}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-cyan transition-colors appearance-none cursor-pointer"
                >
                  <option value="1 Year" className="bg-space-dark text-white">1 Year Horizon</option>
                  <option value="5 Years" className="bg-space-dark text-white">5 Years Horizon</option>
                  <option value="10 Years" className="bg-space-dark text-white">10 Years Horizon</option>
                </select>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-6 py-4 text-base font-extrabold text-black bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-xl hover:from-white hover:to-cyber-cyan transition-all duration-300 shadow-[0_0_20px_rgba(0,242,254,0.4)] group"
              >
                Generate Simulated Futures
                <ChevronRight className="w-5 h-5 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Futuristic Simulation Overlay Loader */}
      <AnimatePresence>
        {isSimulating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center select-none"
          >
            {/* Pulsing Hologram Frame */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,242,254,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,242,254,0.01)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-md w-full glass-panel rounded-3xl p-8 border border-white/20 relative shadow-2xl">
              {/* Spinning Logo Icon */}
              <div className="flex justify-center mb-6">
                <div className="relative w-16 h-16 flex items-center justify-center bg-cyber-cyan/10 rounded-full border border-cyber-cyan/20">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                    className="text-cyber-cyan"
                  >
                    <Compass className="w-8 h-8" />
                  </motion.div>
                  <div className="absolute w-2 h-2 bg-cyber-cyan rounded-full animate-ping" />
                </div>
              </div>

              {/* Header */}
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider mb-2">
                Quantum Simulation Active
              </h2>
              <p className="text-[10px] text-gray-500 font-mono mb-8">
                MATRIX_KEY_SEED: {Math.random().toString(36).substring(2, 10).toUpperCase()} // COMPUTE_THREAD_ACTIVE
              </p>

              {/* Progress Steps list */}
              <div className="space-y-4 text-left">
                {simulationSteps.map((step, idx) => {
                  const isActive = simulationStep === idx;
                  const isCompleted = simulationStep > idx;

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0.3, x: -10 }}
                      animate={{
                        opacity: isActive ? 1 : isCompleted ? 0.6 : 0.2,
                        x: isActive ? 0 : 0,
                      }}
                      className="flex items-center space-x-3 text-xs sm:text-sm font-semibold"
                    >
                      <div className={`p-1.5 rounded-lg border transition-all duration-300 ${
                        isActive
                          ? "bg-cyber-cyan/15 border-cyber-cyan/30"
                          : isCompleted
                          ? "bg-green-500/10 border-green-500/20"
                          : "bg-white/5 border-white/5"
                      }`}>
                        {isCompleted ? <span className="text-green-400">✓</span> : step.icon}
                      </div>
                      <span className={isActive ? "text-cyber-cyan font-bold text-glow-cyan" : "text-gray-300"}>
                        {step.text}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Progress percentage bar */}
              <div className="mt-8 pt-4 border-t border-white/5 space-y-2">
                <div className="flex justify-between text-[10px] font-mono text-gray-500">
                  <span>TIMELINE_ALIGNMENT</span>
                  <span>{Math.round(((simulationStep + 1) / simulationSteps.length) * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple"
                    animate={{ width: `${((simulationStep + 1) / simulationSteps.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
