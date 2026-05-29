"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, DollarSign, Compass, ArrowRight, RefreshCw, MailOpen, AlertCircle, Quote, Sparkles } from "lucide-react";
import RegretChart from "@/components/RegretChart";

interface SimulationInput {
  name: string;
  age: string;
  question: string;
  goal: string;
  risk: number;
  horizon: string;
}

export default function DashboardPage() {
  const [inputData, setInputData] = useState<SimulationInput | null>(null);
  const [activeFutureTab, setActiveFutureTab] = useState<"A" | "B" | "C">("C");

  useEffect(() => {
    const rawData = localStorage.getItem("chronos_simulation_input");
    if (rawData) {
      try {
        setInputData(JSON.parse(rawData));
      } catch (e) {
        console.error("Error parsing simulation data", e);
      }
    } else {
      // Default mock fallback to keep dashboard functional without form completion
      setInputData({
        name: "Alex Mercer",
        age: "28",
        question: "Should I quit my stable corporate Software Engineering job at Google to build a robotics startup, or stay for another 3 years to vest my remaining stocks?",
        goal: "Maximum creative freedom and capital upside",
        risk: 7,
        horizon: "5 Years",
      });
    }
  }, []);

  if (!inputData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        <RefreshCw className="w-6 h-6 animate-spin mr-2" /> Loading timeline configurations...
      </div>
    );
  }

  // Parse key terms from the question to make mock scenarios feel hyper-realistic
  const getScenarios = (input: SimulationInput) => {
    const question = input.question.toLowerCase();
    
    // Default fallback templates
    let templates = {
      A: {
        title: "The Safe Harbor (Status Quo / Conservative Path)",
        summary: `Choose safety and preservation. You stay on the current trajectory, avoiding disruption.`,
        career: "Steady, predictable progression. You gain moderate responsibility but miss out on key technical pivots and leadership growth.",
        financial: "Consistent salary, predictable raises, and stock vesting. Zero capital volatility, resulting in a safe nest egg.",
        personal: "High safety and low stress. Relational circles remain stable, but a recurring feeling of stagnation limits deep exploration.",
        regretScore: Math.round(15 + (input.risk * 4)), // High risk tolerance = high regret if choosing safe path
        letter: `Dear Present Me, I'm writing this ${input.horizon} from a comfortable desk. The stock vested, the bank account is healthy, and life is peaceful. But if I'm being honest, I think about that decision every single day. I wonder what would have happened if I trusted myself enough to take that leap. We survived, but I'm not sure we truly soared. Don't let comfort blind you.`
      },
      B: {
        title: "The Hyper-Scale Venture (High Risk / Bold Path)",
        summary: `Take the leap with maximum exposure. You choose the volatile path of highest growth potential.`,
        career: "Accelerated learning curve. You gain massive operational experience, high-level networking, and true creative autonomy.",
        financial: "High cash-flow volatility. Early lean years followed by a 30% probability of massive liquidity event, and 70% probability of pivoting into consultancy.",
        personal: "High stress and occasional burnout. However, the sheer density of experience completely reshapes your self-efficacy and resilience.",
        regretScore: Math.round(55 - (input.risk * 3)), // High risk tolerance = lower regret taking bold path
        letter: `Dear Present Me, what a wild ride. Over the last ${input.horizon}, we faced sleepless nights, pivots, and moments where everything almost collapsed. But we built something real. Even if we didn't hit the absolute peak of financial success, the person I've become is unrecognizable. I have zero regrets about taking the plunge. You have the strength—just make sure you sleep once in a while.`
      },
      C: {
        title: "The Hybrid Synthesis (Alternative / Optimal Alignment)",
        summary: `Select a structured middle path. You launch a staged rollout or strategic compromise to balance downside risk and upside reward.`,
        career: "Strategic leverage. You negotiate part-time parameters, write a consulting arrangement, or run a validation sandbox before commit.",
        financial: "Diverse streams. You secure baseline survival cash flow while maintaining equity/IP ownership, resulting in steady capital growth.",
        personal: "Optimal balance. By preserving bounds, you avoid burnout while nurturing passion, resulting in deep mental and relational health.",
        regretScore: Math.round(8 + (Math.abs(input.risk - 5) * 2.5)), // Closer to moderate risk = lower regret
        letter: `Dear Present Me, this hybrid decision was the smartest thing we ever did. We didn't burn our bridges, but we didn't stay stuck in the golden cage either. Over the past ${input.horizon}, we built a sustainable life that values creative freedom without sacrificing sanity. We proved that you don't have to choose between financial survival and your biggest dreams. Trust the strategy.`
      }
    };

    // Specialize content slightly based on detected words in question
    if (question.includes("startup") || question.includes("business") || question.includes("quit")) {
      templates.A.career = "You remain in your corporate role. You climb the ladders slowly, but you notice a shift in your drive as you become a manager of things you no longer care about.";
      templates.B.career = "You launch the venture. You assume the CEO/Founder role, raising capital, navigating market changes, and establishing a deep personal brand in your industry.";
      templates.C.career = "You create a staged transition—building a validated prototype or consulting on the side for 6 months before executing a soft launch with existing clients.";
    } else if (question.includes("move") || question.includes("city") || question.includes("country") || question.includes("relocate")) {
      templates.A.summary = "You decide to stay in your current location, prioritizing your existing physical community and stable setup.";
      templates.B.summary = "You pack up and relocate completely. You dive headfirst into the new ecosystem, establishing a brand-new home base.";
      templates.C.summary = "You arrange a temporary trial (e.g. 3-month rental or remote-work sprint) to stress-test the new city before committing to a permanent move.";
      
      templates.A.letter = `Dear Present Me, staying home was safe. We kept our friends, stayed close to family, and kept our routines. But I constantly look at maps and flight schedules, thinking about the version of us that lived in a different timezone. We chose comfort, and it feels a bit quiet.`;
      templates.B.letter = `Dear Present Me, the move was terrifying and lonely at first. But forcing ourselves to rebuild in a new environment woke us up. We discovered cultural depth, built an international network, and learned how resilient we truly are. I love this city, and I love that we had the courage to move.`;
      templates.C.letter = `Dear Present Me, the trial run was brilliant. We got a taste of the new environment without the crushing weight of relocation contracts. It let us find the right neighborhood, establish a remote routine, and move permanently with complete clarity. Strategic patience won.`;
    }

    return templates;
  };

  const scenarios = getScenarios(inputData);
  const activeScenario = scenarios[activeFutureTab];

  // Helper to color-code regret scores
  const getRegretBadgeColor = (score: number) => {
    if (score < 20) return "bg-green-500/10 text-green-400 border-green-500/20";
    if (score < 45) return "bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/20";
    return "bg-cyber-pink/10 text-cyber-pink border-cyber-pink/20";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      {/* Background glow radial */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-glow-radial pointer-events-none -z-10" />

      {/* Header with Inputs summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-white/5 pb-8">
        <div>
          <span className="text-xs font-semibold text-cyber-cyan uppercase tracking-wider">Simulation Output Dashboard</span>
          <h1 className="text-3xl font-extrabold text-white mt-1">Simulated Future Outcomes</h1>
          <p className="text-sm text-gray-400 mt-2 max-w-2xl">
            Simulated for <strong className="text-white">{inputData.name}</strong> (Age {inputData.age}) over a{" "}
            <strong className="text-white">{inputData.horizon} Time Horizon</strong> based on the objective:{" "}
            <span className="italic text-cyber-cyan">"{inputData.goal}"</span>.
          </p>
        </div>
        <div className="flex items-center space-x-3 self-start md:self-auto shrink-0">
          <Link
            href="/simulator"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-gray-300 hover:text-white glass-panel rounded-lg hover:bg-white/10 transition-all duration-200"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Re-Simulate
          </Link>
        </div>
      </div>

      {/* Active User Question Quote */}
      <div className="bg-white/5 border border-white/5 rounded-2xl p-5 mb-8 flex items-start space-x-3.5">
        <Quote className="w-8 h-8 text-cyber-cyan/30 shrink-0 transform rotate-180" />
        <div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Simulated Prompt</span>
          <p className="text-sm text-gray-200 mt-1 leading-relaxed italic">"{inputData.question}"</p>
        </div>
      </div>

      {/* 3 Future Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {(["A", "B", "C"] as const).map((key) => {
          const s = scenarios[key];
          const isSelected = activeFutureTab === key;
          const regretColor = s.regretScore < 20 ? "text-green-400" : s.regretScore < 45 ? "text-cyber-cyan" : "text-cyber-pink";

          return (
            <div
              key={key}
              onClick={() => setActiveFutureTab(key)}
              className={`glass-panel cursor-pointer rounded-2xl p-6 border transition-all duration-300 relative group overflow-hidden ${
                isSelected
                  ? "border-cyber-cyan bg-cyber-cyan/[0.03] shadow-[0_0_20px_rgba(0,242,254,0.1)]"
                  : "border-white/5 hover:border-white/20 hover:bg-white/[0.02]"
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyber-cyan to-cyber-blue" />
              )}
              <div className="flex justify-between items-start mb-4">
                <span className={`text-xs font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                  key === "A" ? "border-green-500/20 text-green-400 bg-green-500/5" :
                  key === "B" ? "border-cyber-cyan/20 text-cyber-cyan bg-cyber-cyan/5" :
                  "border-cyber-purple/20 text-cyber-purple bg-cyber-purple/5"
                }`}>
                  Future {key}
                </span>
                <div className="text-right">
                  <span className="text-[9px] uppercase text-gray-500 tracking-wider block">Regret Index</span>
                  <span className={`text-sm font-black ${regretColor}`}>{s.regretScore}%</span>
                </div>
              </div>

              <h3 className="text-base font-extrabold text-white mb-2 group-hover:text-cyber-cyan transition-colors line-clamp-1">
                {s.title.split("(")[0]}
              </h3>
              <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                {s.summary}
              </p>
              
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-gray-500 group-hover:text-white transition-colors">
                <span>View Full Branch Details</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Left Side Detailed Scenarios / Right Side Chart comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        
        {/* Left Side: Detailed Scenario Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-cyber-cyan to-cyber-purple" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[10px] text-cyber-cyan uppercase tracking-widest font-bold">Projection Details</span>
                <h2 className="text-xl font-bold text-white mt-0.5">{activeScenario.title}</h2>
              </div>
              <span className={`self-start sm:self-auto text-xs font-bold border px-3 py-1 rounded-full ${getRegretBadgeColor(activeScenario.regretScore)}`}>
                Regret Score: {activeScenario.regretScore}%
              </span>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed mb-8 border-b border-white/5 pb-6">
              {activeScenario.summary}
            </p>

            {/* Outcome categories list */}
            <div className="space-y-6">
              {/* Career */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 text-cyber-cyan mt-0.5 shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Career & Competence Velocity</h4>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1.5 leading-relaxed">{activeScenario.career}</p>
                </div>
              </div>

              {/* Financial */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 text-cyber-purple mt-0.5 shrink-0">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Financial Leverage & Capital Structure</h4>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1.5 leading-relaxed">{activeScenario.financial}</p>
                </div>
              </div>

              {/* Personal Growth */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 text-cyber-pink mt-0.5 shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Personal Growth & Relational Equilibrium</h4>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1.5 leading-relaxed">{activeScenario.personal}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Present Self recommendation & Letter from Future Self */}
        <div className="space-y-6">
          
          {/* Recommendation Card */}
          {(() => {
            // Find recommended scenario (lowest regret score)
            const optimalKey = scenarios.C.regretScore < scenarios.A.regretScore && scenarios.C.regretScore < scenarios.B.regretScore ? "C" : scenarios.A.regretScore < scenarios.B.regretScore ? "A" : "B";
            const optimalScenario = scenarios[optimalKey];

            return (
              <div className="glass-panel rounded-3xl p-6 border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 text-cyber-cyan opacity-20">
                  <Sparkles className="w-12 h-12" />
                </div>
                <span className="text-[10px] text-cyber-purple uppercase tracking-widest font-bold block">
                  Agent Recommendation
                </span>
                <h3 className="text-base font-extrabold text-white mt-1.5">
                  Optimal Pathway: Future {optimalKey}
                </h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Based on a risk tolerance of <strong className="text-white">{inputData.risk}/10</strong> and the primary goal of <strong className="text-white">"{inputData.goal}"</strong>, our Regret Engine recommends executing the <strong className="text-cyber-cyan">{optimalScenario.title.split("(")[0]}</strong>. It limits the downside volatility while validating the upside index.
                </p>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-gray-500">Confidence Interval: 94.2%</span>
                  <span className="text-[10px] text-green-400 font-mono">RECOMMENDED</span>
                </div>
              </div>
            );
          })()}

          {/* Letter from Future Self (Mini Hologram Visual) */}
          <div className="glass-panel rounded-3xl p-6 border border-white/10 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center space-x-2 mb-4">
              <MailOpen className="w-5 h-5 text-cyber-cyan shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-white">Future Self Transmission</h3>
                <span className="text-[9px] font-mono text-gray-500 uppercase">Received from Horizon {inputData.horizon}</span>
              </div>
            </div>
            
            <div className="bg-black/50 border border-white/5 rounded-xl p-4 relative overflow-hidden min-h-[170px] flex items-center justify-center">
              {/* Scanline overlay effect */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,242,254,0.03)_50%,transparent_50%)] bg-[size:100%_4px] pointer-events-none" />
              
              <p className="text-xs text-cyber-cyan/90 leading-relaxed font-mono relative z-10 italic">
                "{activeScenario.letter}"
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between text-[9px] font-mono text-gray-500">
              <span>SOURCE_NODE: FUTURE_SELF_{activeFutureTab}</span>
              <span className="text-cyber-cyan animate-pulse">● SECURE_FEED</span>
            </div>
          </div>

        </div>
      </div>

      {/* Regret Analysis Section (Visual Charts) */}
      <section className="mt-12">
        <div className="mb-6">
          <span className="text-xs font-semibold text-cyber-purple uppercase tracking-wider">Algorithmic Integrity</span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">Quantitative Regret Modeling</h2>
        </div>
        <RegretChart
          scores={{
            A: scenarios.A.regretScore,
            B: scenarios.B.regretScore,
            C: scenarios.C.regretScore,
          }}
          labels={{
            A: `Future A: ${scenarios.A.title.split("(")[0]}`,
            B: `Future B: ${scenarios.B.title.split("(")[0]}`,
            C: `Future C: ${scenarios.C.title.split("(")[0]}`,
          }}
        />
      </section>
    </div>
  );
}
