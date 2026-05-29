"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Users, Sparkles, Cpu, Send, RefreshCw, MessageSquareCode, ArrowRight, Activity, AlertCircle, Quote } from "lucide-react";

interface Message {
  sender: "user" | "future";
  text: string;
  timestamp: string;
}

interface FutureProfile {
  id: "1Y" | "5Y" | "10Y";
  name: string;
  tagline: string;
  avatar: string;
  color: string;
  glow: string;
  badge: string;
  confidence: number;
  regret: number;
  thread: string;
  welcomeMessage: string;
}

export default function FutureSelfChatPage() {
  const [activeTimeline, setActiveTimeline] = useState<"1Y" | "5Y" | "10Y" | "all">("1Y");
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState<{ [key: string]: boolean }>({});
  
  // Chat history state grouped by timeline ID
  const [chatHistories, setChatHistories] = useState<{ [key: string]: Message[] }>({
    "1Y": [
      {
        sender: "future",
        text: "Hi. I'm you, one year from now. Ask me anything about the path you're considering.",
        timestamp: "T+1Y // 08:00",
      },
    ],
    "5Y": [
      {
        sender: "future",
        text: "I've already experienced the consequences of many of your current choices. Let's talk.",
        timestamp: "T+5Y // 08:00",
      },
    ],
    "10Y": [
      {
        sender: "future",
        text: "I'm the version of you that exists ten years ahead. I can tell you which opportunities mattered most.",
        timestamp: "T+10Y // 08:00",
      },
    ],
  });

  // "Ask All Futures" states
  const [allFuturesQuery, setAllFuturesQuery] = useState("");
  const [allFuturesInput, setAllFuturesInput] = useState("");
  const [allFuturesResponses, setAllFuturesResponses] = useState<{
    "1Y": string;
    "5Y": string;
    "10Y": string;
  } | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const futures: { [key: string]: FutureProfile } = {
    "1Y": {
      id: "1Y",
      name: "Future Self (1 Year)",
      tagline: "Immediate consequence horizon",
      avatar: "T1",
      color: "from-green-400 to-emerald-500",
      glow: "shadow-[0_0_15px_rgba(16,185,129,0.3)]",
      badge: "border-green-500/20 text-green-400 bg-green-500/5",
      confidence: 92,
      regret: 18,
      thread: "SECURE_THREAD_01 // ACTIVE_T+1Y",
      welcomeMessage: "Hi. I'm you, one year from now. Ask me anything about the path you're considering.",
    },
    "5Y": {
      id: "5Y",
      name: "Future Self (5 Years)",
      tagline: "Accumulation & refinement horizon",
      avatar: "T5",
      color: "from-cyber-cyan to-cyber-blue",
      glow: "shadow-[0_0_15px_rgba(0,242,254,0.3)]",
      badge: "border-cyber-cyan/20 text-cyber-cyan bg-cyber-cyan/5",
      confidence: 68,
      regret: 32,
      thread: "COMPUTE_THREAD_05 // ACTIVE_T+5Y",
      welcomeMessage: "I've already experienced the consequences of many of your current choices. Let's talk.",
    },
    "10Y": {
      id: "10Y",
      name: "Future Self (10 Years)",
      tagline: "Legacy & philosophical horizon",
      avatar: "T10",
      color: "from-cyber-purple to-cyber-pink",
      glow: "shadow-[0_0_15px_rgba(155,81,224,0.3)]",
      badge: "border-cyber-purple/20 text-cyber-purple bg-cyber-purple/5",
      confidence: 34,
      regret: 45,
      thread: "STOCHASTIC_NODE_10 // ACTIVE_T+10Y",
      welcomeMessage: "I'm the version of you that exists ten years ahead. I can tell you which opportunities mattered most.",
    },
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistories, activeTimeline]);

  // Synthetic keyword-based response routing
  const getSyntheticResponse = (horizon: "1Y" | "5Y" | "10Y", query: string) => {
    const q = query.toLowerCase();
    
    if (horizon === "1Y") {
      if (q.includes("career") || q.includes("job") || q.includes("work") || q.includes("quit") || q.includes("startup")) {
        return "Looking back at the past 12 months, I'm glad we started taking risks. The transition was stressful and we had some sleepless nights worrying about cash flow, but the learning velocity has tripled. We're still laying down foundations, but we've avoided the stagnant route.";
      }
      if (q.includes("money") || q.includes("finance") || q.includes("invest") || q.includes("rich") || q.includes("salary")) {
        return "Financially, we've had to make some adjustments. Taking this path cut our immediate cash flow, and we've had to be careful with spending. But we've set up survival budgets, and early indicators show the long-term assets we are building are gaining value.";
      }
      if (q.includes("relationship") || q.includes("love") || q.includes("marry") || q.includes("family") || q.includes("friend")) {
        return "The relationships have shifted slightly. The intense focus on our goals left less time for casual hangouts, but the core friendships remained rock solid. We've had to be deliberate about checking in on family.";
      }
      if (q.includes("study") || q.includes("school") || q.includes("abroad") || q.includes("university")) {
        return "The change in environment was intense. The culture shock and academic workload in the first few months made us question our decision. But we are finally settling in and finding our stride. It's expanding our world.";
      }
      return "At the one-year mark, things are still emerging. The immediate shock of the decision has worn off, and we are working hard to build the daily habits. It's challenging but we are moving forward.";
    }
    
    if (horizon === "5Y") {
      if (q.includes("career") || q.includes("job") || q.includes("work") || q.includes("quit") || q.includes("startup")) {
        return "Five years out, we've achieved a dominant professional footing. The early risks paid off, and we are running operations with real leverage and authority. There was a major burnout point in Year 3 that almost broke us, but we redesigned our bounds and survived.";
      }
      if (q.includes("money") || q.includes("finance") || q.includes("invest") || q.includes("rich") || q.includes("salary")) {
        return "Our financial structure is diverse now. The early volatility stabilized, and the equity or skill assets we built are producing consistent cash flow. We are no longer stressed about base survival; now it's about compounding what we have.";
      }
      if (q.includes("relationship") || q.includes("love") || q.includes("marry") || q.includes("family") || q.includes("friend")) {
        return "Looking at my life now, some relationships faded as paths diverged, but the ones that remained became deeply meaningful. We built a home base and realized that career success without emotional safety is hollow.";
      }
      if (q.includes("study") || q.includes("school") || q.includes("abroad") || q.includes("university")) {
        return "The global perspective from studying abroad completely unlocked our five-year trajectory. The international network we built is what enabled our current role. It was a catalyst that changed our entire thinking.";
      }
      return "From the five-year perspective, the choices you are making now are the foundation blocks. We went through a major refinement phase, and we've successfully validated our goals. Keep pushing.";
    }
    
    // 10Y
    if (q.includes("career") || q.includes("job") || q.includes("work") || q.includes("quit") || q.includes("startup")) {
      return "A decade later, I can tell you that the titles and companies didn't matter as much as the freedom we bought. The startup struggles are a distant memory; what remains is our autonomy. I'm glad we prioritized creativity over staying in a golden cage.";
    }
    if (q.includes("money") || q.includes("finance") || q.includes("invest") || q.includes("rich") || q.includes("salary")) {
      return "Ten years out, we have true capital peace. We learned that money is just a tool to buy back our time. We didn't hit the absolute peak of billionaires, but we built sovereign assets that let us work when we want.";
    }
    if (q.includes("relationship") || q.includes("love") || q.includes("marry") || q.includes("family") || q.includes("friend")) {
      return "My biggest pieces of advice are relational. The hours spent coding or worrying about vesting schedules are forgotten; the moments spent traveling with family or laughing with close friends are what shine. Protect your people above all.";
    }
    if (q.includes("study") || q.includes("school") || q.includes("abroad") || q.includes("university")) {
      return "That period abroad remains one of the defining chapters of our life. The friendships we formed then are still active today. It completely reshaped how we see humanity and where we choose to live.";
    }
    return "Ten years ahead, the daily anxieties that feel huge to you now look tiny from here. Focus on the core pillars: health, sovereignty, and deep relationships. The details will resolve themselves.";
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || activeTimeline === "all") return;

    const currentTimeline = activeTimeline;
    const userMsgText = inputMessage;
    setInputMessage("");

    // 1. Add User Message
    const userMessage: Message = {
      sender: "user",
      text: userMsgText,
      timestamp: `PRESENT // ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    };

    setChatHistories((prev) => ({
      ...prev,
      [currentTimeline]: [...prev[currentTimeline], userMessage]
    }));

    // 2. Set Typing State
    setIsTyping((prev) => ({ ...prev, [currentTimeline]: true }));

    // 3. Trigger simulated response after short delay
    setTimeout(() => {
      const responseText = getSyntheticResponse(currentTimeline, userMsgText);
      const futureMessage: Message = {
        sender: "future",
        text: responseText,
        timestamp: `T+${currentTimeline} // ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
      };

      setChatHistories((prev) => ({
        ...prev,
        [currentTimeline]: [...prev[currentTimeline], futureMessage]
      }));
      setIsTyping((prev) => ({ ...prev, [currentTimeline]: false }));
    }, 1500);
  };

  const handleAskAllFutures = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allFuturesInput.trim()) return;

    const query = allFuturesInput;
    setAllFuturesQuery(query);
    setAllFuturesInput("");
    setAllFuturesResponses(null);

    // Set typing state for all
    setIsTyping({ "1Y": true, "5Y": true, "10Y": true });

    setTimeout(() => {
      setAllFuturesResponses({
        "1Y": getSyntheticResponse("1Y", query),
        "5Y": getSyntheticResponse("5Y", query),
        "10Y": getSyntheticResponse("10Y", query)
      });
      setIsTyping({ "1Y": false, "5Y": false, "10Y": false });
    }, 1800);
  };

  const currentProfile = activeTimeline !== "all" ? futures[activeTimeline] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-4rem)] flex flex-col justify-between">
      {/* Background glow radial */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-glow-radial pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="flex-grow grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[500px] h-full overflow-hidden">
        
        {/* Sidebar Panel */}
        <div className="md:col-span-1 glass-panel rounded-3xl p-4 border border-white/10 flex flex-col justify-between h-full overflow-y-auto no-scrollbar">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] text-cyber-cyan uppercase tracking-widest font-bold block mb-1">Select Horizon</span>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Timeline Nodes</h2>
            </div>

            <div className="space-y-2 pt-2">
              {(["1Y", "5Y", "10Y"] as const).map((key) => {
                const f = futures[key];
                const isSelected = activeTimeline === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTimeline(key)}
                    className={`w-full flex items-center p-3 rounded-2xl border transition-all duration-300 ${
                      isSelected
                        ? "border-cyber-cyan bg-cyber-cyan/[0.04] text-white"
                        : "border-white/5 bg-transparent text-gray-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${f.color} flex items-center justify-center text-xs font-black text-black shrink-0 ${f.glow}`}>
                      {f.avatar}
                    </div>
                    <div className="text-left ml-3 overflow-hidden">
                      <span className="text-xs font-bold block">{f.name}</span>
                      <span className="text-[9px] text-gray-500 block truncate">{f.tagline}</span>
                    </div>
                  </button>
                );
              })}

              <div className="border-t border-white/5 pt-2 my-2" />

              {/* Ask All Futures Button */}
              <button
                onClick={() => setActiveTimeline("all")}
                className={`w-full flex items-center justify-center p-3 rounded-2xl border transition-all duration-300 font-bold text-xs ${
                  activeTimeline === "all"
                    ? "border-cyber-purple bg-cyber-purple/[0.06] text-white shadow-[0_0_15px_rgba(155,81,224,0.15)]"
                    : "border-white/5 bg-transparent text-gray-400 hover:border-white/20 hover:text-white"
                }`}
              >
                <Sparkles className="w-4 h-4 text-cyber-purple mr-1.5 shrink-0" />
                Ask All Futures
              </button>
            </div>
          </div>

          <div className="hidden md:flex flex-col space-y-2 mt-8 bg-white/5 p-3 rounded-2xl border border-white/5 text-[10px] text-gray-500">
            <div className="flex items-center space-x-1">
              <MessageSquareCode className="w-3.5 h-3.5 text-cyber-cyan shrink-0" />
              <span className="font-bold uppercase tracking-wider text-gray-400">Agent Matrix Ledger</span>
            </div>
            <p className="leading-relaxed">
              Timelines represent synthetic evaluations based on the current simulation configuration. Standard error margin: &plusmn;3.4%.
            </p>
          </div>
        </div>

        {/* Chat / Multi-Response Terminal Panel */}
        <div className="md:col-span-3 glass-panel rounded-3xl border border-white/10 flex flex-col overflow-hidden h-full relative">
          
          <AnimatePresence mode="wait">
            {activeTimeline !== "all" && currentProfile ? (
              // ==========================================
              // SINGLE FUTURE SELF CHAT WINDOW
              // ==========================================
              <motion.div
                key={activeTimeline}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col h-full overflow-hidden"
              >
                {/* Header with Dashboard Meters */}
                <div className="p-4 sm:p-5 border-b border-white/5 bg-black/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${currentProfile.color} flex items-center justify-center text-sm font-black text-black shrink-0 ${currentProfile.glow}`}>
                      {currentProfile.avatar}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{currentProfile.name}</h3>
                      <span className="text-[9px] font-mono text-cyber-cyan uppercase tracking-widest block">
                        {currentProfile.thread}
                      </span>
                    </div>
                  </div>

                  {/* Meters Row */}
                  <div className="flex items-center space-x-6 w-full sm:w-auto text-xs">
                    {/* Confidence Meter */}
                    <div className="flex flex-col w-20 sm:w-24">
                      <div className="flex justify-between text-[9px] font-bold text-gray-500 mb-1">
                        <span>CONFIDENCE</span>
                        <span className="text-white">{currentProfile.confidence}%</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-cyber-cyan rounded-full"
                          style={{ width: `${currentProfile.confidence}%` }}
                        />
                      </div>
                    </div>

                    {/* Regret Meter */}
                    <div className="flex flex-col w-20 sm:w-24">
                      <div className="flex justify-between text-[9px] font-bold text-gray-500 mb-1">
                        <span>REGRET SCORE</span>
                        <span className="text-cyber-pink">{currentProfile.regret}%</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-cyber-pink rounded-full"
                          style={{ width: `${currentProfile.regret}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages Display Area */}
                <div className="flex-grow p-4 sm:p-6 overflow-y-auto space-y-4 no-scrollbar">
                  {chatHistories[activeTimeline].map((msg, idx) => {
                    const isUser = msg.sender === "user";
                    return (
                      <div
                        key={idx}
                        className={`flex ${isUser ? "justify-end" : "justify-start"} w-full`}
                      >
                        <div className={`max-w-[80%] flex flex-col ${isUser ? "items-end" : "items-start"}`}>
                          <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                            isUser
                              ? "bg-cyber-cyan/[0.05] border-cyber-cyan/20 text-white rounded-tr-none"
                              : "bg-white/5 border-white/5 text-gray-300 rounded-tl-none"
                          }`}>
                            {msg.text}
                          </div>
                          <span className="text-[9px] font-mono text-gray-600 mt-1 uppercase">
                            {msg.timestamp}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Simulated typing indicator */}
                  {isTyping[activeTimeline] && (
                    <div className="flex justify-start w-full">
                      <div className="flex flex-col items-start">
                        <div className="bg-white/5 border border-white/5 p-4 rounded-2xl rounded-tl-none text-gray-500 text-xs flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                          <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                          <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                          <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest pl-1">
                            neural decoding...
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Input block */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-white/5 bg-black/40 flex items-center space-x-3">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder={`Transmit message to ${currentProfile.name}...`}
                    disabled={isTyping[activeTimeline]}
                    className="flex-grow bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan transition-colors disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isTyping[activeTimeline]}
                    className="p-3 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-xl text-black font-extrabold hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] transition-all duration-300 disabled:opacity-30 disabled:hover:shadow-none shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            ) : (
              // ==========================================
              // "ASK ALL FUTURES" MODE
              // ==========================================
              <motion.div
                key="all-futures"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col h-full overflow-hidden"
              >
                {/* Header */}
                <div className="p-4 sm:p-5 border-b border-white/5 bg-black/30 flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-cyber-purple" />
                    <div>
                      <h3 className="text-sm font-bold text-white">Ask All Futures</h3>
                      <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">
                        CONCURRENT_TIMELINE_COMPARISON
                      </span>
                    </div>
                  </div>
                  <span className="text-[9px] uppercase tracking-widest bg-white/5 border border-white/5 px-2.5 py-1 rounded-md text-gray-400 font-mono">
                    3 Nodes Connected
                  </span>
                </div>

                {/* Dashboard View */}
                <div className="flex-grow p-4 sm:p-6 overflow-y-auto no-scrollbar space-y-6">
                  {/* User query representation */}
                  {allFuturesQuery ? (
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex items-start space-x-3">
                      <Quote className="w-6 h-6 text-cyber-purple/40 shrink-0 transform rotate-180" />
                      <div>
                        <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold font-mono">Comparative Query</span>
                        <p className="text-xs sm:text-sm text-gray-200 italic mt-0.5">"{allFuturesQuery}"</p>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto py-12">
                      <MessageSquareCode className="w-12 h-12 text-cyber-purple/30 mb-4 animate-pulse" />
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider">Multi-Horizon Query</h4>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                        Input a question below to broadcast it to all three future timelines simultaneously. See how responses evolve as time horizons lengthen.
                      </p>
                      {/* Suggestion list */}
                      <div className="mt-6 w-full space-y-2">
                        <button
                          onClick={() => setAllFuturesInput("Should I quit my job to start a business?")}
                          className="w-full text-left p-2.5 bg-white/5 border border-white/5 hover:border-cyber-purple/30 rounded-xl text-[10px] text-gray-400 hover:text-white transition-colors"
                        >
                          &rarr; "Should I quit my job to start a business?"
                        </button>
                        <button
                          onClick={() => setAllFuturesInput("Should I relocate to study abroad?")}
                          className="w-full text-left p-2.5 bg-white/5 border border-white/5 hover:border-cyber-purple/30 rounded-xl text-[10px] text-gray-400 hover:text-white transition-colors"
                        >
                          &rarr; "Should I relocate to study abroad?"
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 3-Column side-by-side responses */}
                  {(allFuturesResponses || isTyping["1Y"]) && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {(["1Y", "5Y", "10Y"] as const).map((key) => {
                        const f = futures[key];
                        const typing = isTyping[key];
                        const response = allFuturesResponses?.[key];

                        return (
                          <div
                            key={key}
                            className={`glass-panel border rounded-2xl p-5 flex flex-col justify-between min-h-[220px] transition-all duration-300 relative ${
                              typing ? "border-cyber-cyan/30 animate-pulse" : "border-white/5"
                            }`}
                          >
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyber-cyan to-cyber-purple opacity-40" />
                            
                            <div>
                              {/* Horizon details header */}
                              <div className="flex justify-between items-center mb-4">
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${f.badge}`}>
                                  {f.name.split(" ")[2].replace("(", "").replace(")", "")}
                                </span>
                                <span className="text-[8px] font-mono text-gray-500">{f.thread.split(" ")[0]}</span>
                              </div>

                              {/* Responses block */}
                              {typing ? (
                                <div className="space-y-2 mt-4">
                                  <div className="h-3 w-3/4 bg-white/5 rounded animate-pulse" />
                                  <div className="h-3 w-5/6 bg-white/5 rounded animate-pulse" />
                                  <div className="h-3 w-2/3 bg-white/5 rounded animate-pulse" />
                                </div>
                              ) : (
                                <p className="text-[11px] sm:text-xs text-gray-300 leading-relaxed font-mono italic">
                                  "{response}"
                                </p>
                              )}
                            </div>

                            {/* Column Footer */}
                            {!typing && (
                              <div className="mt-6 pt-3 border-t border-white/5 flex justify-between text-[8px] text-gray-500 font-mono">
                                <span>CONFIDENCE: {f.confidence}%</span>
                                <span>REGRET: {f.regret}%</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Input block */}
                <form onSubmit={handleAskAllFutures} className="p-4 border-t border-white/5 bg-black/40 flex items-center space-x-3">
                  <input
                    type="text"
                    value={allFuturesInput}
                    onChange={(e) => setAllFuturesInput(e.target.value)}
                    placeholder="Broadcast comparative query to all timelines..."
                    disabled={isTyping["1Y"]}
                    className="flex-grow bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-purple transition-colors disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!allFuturesInput.trim() || isTyping["1Y"]}
                    className="p-3 bg-gradient-to-r from-cyber-purple to-cyber-pink rounded-xl text-white font-extrabold hover:shadow-[0_0_15px_rgba(155,81,224,0.4)] transition-all duration-300 disabled:opacity-30 disabled:hover:shadow-none shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
