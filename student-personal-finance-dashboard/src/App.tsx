import React, { useState } from "react";
import {
  Upload,
  Sparkles,
  TrendingUp,
  Utensils,
  ShoppingBag,
  CreditCard,
  Car,
  Coins,
  BookOpen,
  Calendar,
  Layers,
  ArrowRight,
  ShieldCheck,
  Search,
  CheckCircle,
  AlertTriangle,
  Info,
  DollarSign,
  Briefcase,
  ExternalLink,
  ChevronRight,
  FileText
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { StatementAnalysis, Transaction, SubscriptionItem } from "./types";
import { SAMPLE_STATEMENTS, INITIAL_DASHBOARD_DATA } from "./data";
import MetricCards from "./components/MetricCards";
import BudgetSimulator from "./components/BudgetSimulator";
import SipCalculator from "./components/SipCalculator";

// Dynamic map for category icons
const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case "Utensils":
      return <Utensils className="h-4 w-4" />;
    case "ShoppingBag":
      return <ShoppingBag className="h-4 w-4" />;
    case "CreditCard":
      return <CreditCard className="h-4 w-4" />;
    case "TrendingUp":
      return <TrendingUp className="h-4 w-4" />;
    case "Car":
      return <Car className="h-4 w-4" />;
    case "BookOpen":
      return <BookOpen className="h-4 w-4" />;
    default:
      return <Coins className="h-4 w-4" />;
  }
};

export default function App() {
  const [activeAnalysis, setActiveAnalysis] = useState<StatementAnalysis>(INITIAL_DASHBOARD_DATA);
  const [rawText, setRawText] = useState<string>(SAMPLE_STATEMENTS[0].rawText);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(SAMPLE_STATEMENTS[0].id);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Custom states for filter/search transaction list
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("All");
  const [txTypeFilter, setTxTypeFilter] = useState<"All" | "credit" | "debit">("All");

  // Drag and drop states
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Switch presets
  const handlePresetChange = (presetId: string) => {
    const preset = SAMPLE_STATEMENTS.find((p) => p.id === presetId);
    if (preset) {
      setSelectedPresetId(presetId);
      setRawText(preset.rawText);
      setErrorMsg(null);
    }
  };

  // Drag & drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setErrorMsg(null);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type === "text/plain" || file.name.endsWith(".txt") || file.name.endsWith(".csv")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const text = event.target?.result;
          if (typeof text === "string") {
            setRawText(text);
          }
        };
        reader.readAsText(file);
      } else {
        setErrorMsg("Please drop plain text (.txt) or CSV (.csv) statements standard files.");
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result;
        if (typeof text === "string") {
          setRawText(text);
        }
      };
      reader.readAsText(file);
    }
  };

  // Submit to backend API /api/analyze-statement
  const runAiAnalysis = async () => {
    if (!rawText.trim()) {
      setErrorMsg("Please paste or load a statement before starting AI parsing.");
      return;
    }

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/analyze-statement", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ rawText }),
      });

      const resJson = await response.json();
      if (!response.ok || !resJson.success) {
        throw new Error(resJson.error || "Server could not parse text with Gemini.");
      }

      setActiveAnalysis(resJson.data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected error occurred during AI analysis. Please run again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Reset to default
  const resetToDefaultData = () => {
    setActiveAnalysis(INITIAL_DASHBOARD_DATA);
    setRawText(SAMPLE_STATEMENTS[0].rawText);
    setSelectedPresetId(SAMPLE_STATEMENTS[0].id);
    setErrorMsg(null);
  };

  // Filter transactions
  const filteredTransactions = activeAnalysis.transactions.filter((tx) => {
    const matchesSearch =
      tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategoryFilter === "All" || tx.category === activeCategoryFilter;
    const matchesType = txTypeFilter === "All" || tx.type === txTypeFilter;

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans antialiased selection:bg-[#00FF5F] selection:text-black pb-20" id="studentvault-app-container">
      
      {/* HEADER SECTION */}
      <header className="border-b border-[#222] bg-[#0A0A0A] sticky top-0 z-50 transition-all" id="studentvault-header">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00FF5F] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,255,95,0.25)]">
              <div className="w-5 h-5 bg-black rounded-xs rotate-45" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tighter text-white">STUDENTVAULT.</span>
              <span className="text-[9px] block uppercase text-gray-500 tracking-widest font-bold font-mono">UPI & Allowance Audit</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <a href="#section-uploader" className="hover:text-[#00FF5F] transition-colors">Load Statements</a>
              <a href="#section-metrics" className="hover:text-[#00FF5F] transition-colors">At A Glance</a>
              <a href="#section-breakdowns" className="hover:text-[#00FF5F] transition-colors">Spending Audit</a>
              <a href="#section-compounding" className="hover:text-[#00FF5F] transition-colors">Sip Optimizer</a>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById("section-uploader");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-white text-black px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#00FF5F] hover:shadow-[0_0_15px_rgba(0,255,95,0.4)] transition-all cursor-pointer"
            >
              Upload Statement
            </button>
          </div>
        </div>
      </header>

      {/* CORE HERO SUMMARY HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(0,255,95,0.12),transparent)] border-b border-[#1A1A1A] py-16" id="section-hero">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-800 bg-[#161616] px-3.5 py-1.5 text-xs text-gray-400 font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#00FF5F] animate-pulse" />
              Tailored Indian Student Finance Engine
            </div>

            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-white">
              SAY GOODBYE TO<br/>
              <span className="text-[#00FF5F] underline decoration-wavy decoration-2 underline-offset-8">"WHERE DID MY BUDGET GO?"</span>
            </h1>

            <p className="text-gray-400 text-sm md:text-base max-w-xl font-medium leading-relaxed">
              Pocket money, high-frequency tea tapris, split roommate utilities, and automatic SIPs are hard to track. 
              Paste your raw SMS threads, UPI logs, or bank PDF statement text, and let our Gemini model instantly categorize your spending.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-stretch pt-2">
              <a
                href="#section-uploader"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4.5 text-xs font-black uppercase tracking-widest text-black hover:bg-[#00FF5F] transition-all"
              >
                Launch Scanner <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={resetToDefaultData}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-800 bg-[#161616] px-6 py-4.5 text-xs font-black uppercase tracking-widest text-white hover:border-gray-700 transition-all cursor-pointer"
              >
                Reset Demo Data
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[40px] border border-[#222] bg-[#161616] p-8 relative shadow-2xl">
              <div className="absolute top-4 right-4 text-[9px] font-mono uppercase bg-[#222] px-2.5 py-1 rounded text-gray-400">
                Live Stats Dashboard
              </div>

              <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Current Balance</span>
              <h2 className="text-6xl font-black text-white tracking-tighter mt-1">
                ₹{(activeAnalysis.totalIncome - activeAnalysis.totalExpenses).toLocaleString("en-IN")}
              </h2>
              <div className="flex items-center gap-2 mt-2 text-[#00FF5F] text-xs font-bold uppercase">
                <span>★ Active Savings Rate: {activeAnalysis.savingsRate}%</span>
              </div>

              <div className="mt-8 space-y-4">
                <div className="border-t border-[#222] pt-4 flex justify-between text-xs">
                  <span className="text-gray-400">Monthly Inflow (Credits)</span>
                  <span className="font-bold text-[#00FF5F]">₹{activeAnalysis.totalIncome.toLocaleString("en-IN")}</span>
                </div>
                <div className="border-t border-[#222] pt-4 flex justify-between text-xs">
                  <span className="text-gray-400">Monthly Outflow (Spend)</span>
                  <span className="font-bold text-rose-400">₹{activeAnalysis.totalExpenses.toLocaleString("en-IN")}</span>
                </div>
                <div className="border-t border-[#222] pt-4 flex justify-between text-xs">
                  <span className="text-gray-400">Target Categories Tracked</span>
                  <span className="font-bold text-white">{activeAnalysis.categories.length} Primary Fields</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PASTE / CHOOSE STATEMENT BOX */}
      <div className="max-w-7xl mx-auto px-6 py-12 scroll-mt-24" id="section-uploader">
        <div className="rounded-[32px] border border-[#222] bg-[#161616] p-8 shadow-xl">
          
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-6 border-b border-[#222]">
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-[#00FF5F]" />
                1. Select Preset College Ledger or Upload Yours
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Paste any UPI history, SBI/HDFC/ICICI SMS updates, or drag a text file containing transactions.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SAMPLE_STATEMENTS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handlePresetChange(item.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wide transition-all ${
                    selectedPresetId === item.id
                      ? "bg-[#00FF5F] text-black shadow-lg"
                      : "bg-[#222] text-gray-400 hover:bg-gray-800"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            
            {/* Input column */}
            <div className="lg:col-span-8 flex flex-col space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex justify-between">
                <span>Enter Transaction Ledger text:</span>
                <span className="text-[#00FF5F] underline font-mono">Pasting raw SMS text is fully supported</span>
              </label>

              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative flex-grow border-2 border-dashed rounded-2xl p-1 transition-all ${
                  isDragging ? "border-[#00FF5F]" : "border-[#222]"
                }`}
              >
                <textarea
                  id="ledger-text-area"
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Paste or drop any standard Bank PDF transactions, statement text, GPay ledger screenshots descriptions, or UPI messages here..."
                  className="w-full h-80 bg-[#0d0d0d] rounded-xl p-5 text-sm font-mono text-white focus:outline-hidden focus:ring-2 focus:ring-[#00FF5F] resize-none"
                />

                {isDragging && (
                  <div className="absolute inset-0 bg-black/95 rounded-2xl flex flex-col items-center justify-center text-[#00FF5F] space-y-2">
                    <Upload className="h-10 w-10 animate-bounce" />
                    <span className="font-bold text-sm uppercase tracking-widest">Drop Statement File Now!</span>
                  </div>
                )}
              </div>

              {/* Upload controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="relative">
                  <input
                    type="file"
                    accept=".txt,.csv"
                    onChange={handleFileUpload}
                    id="statement-file-input"
                    className="hidden"
                  />
                  <label
                    htmlFor="statement-file-input"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#222] hover:bg-[#333] tracking-widest uppercase text-[10px] font-bold text-white transition-all cursor-pointer border border-[#333]"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#00FF5F]" /> Open .txt / .csv file
                  </label>
                </div>

                <button
                  onClick={runAiAnalysis}
                  disabled={isAnalyzing}
                  className="inline-flex items-center justify-center gap-3 bg-[#00FF5F] text-black px-8 py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:shadow-[0_0_20px_rgba(0,255,95,0.4)] disabled:opacity-50 transition-all cursor-pointer"
                >
                  {isAnalyzing ? (
                    <>
                      <span className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      Analyzing with Gemini LLM...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Analyze & Audit with AI
                    </>
                  )}
                </button>
              </div>

              {errorMsg && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs flex gap-2 items-start mt-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>

            {/* Guide sidebar */}
            <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[#222] bg-[#0d0d0d] p-6 space-y-6">
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#00FF5F]">
                  How statements work:
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Student Vault's processing stack handles generic, messy text blocks. If you copy messages from Google Pay or split transactions, we'll organize them automatically.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex gap-3 text-xs">
                    <span className="text-[#00FF5F] font-bold shrink-0">✔</span>
                    <span className="text-gray-400">SBI, HDFC, ICICI, Payne UPI SMS statements supported.</span>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <span className="text-[#00FF5F] font-bold shrink-0">✔</span>
                    <span className="text-gray-400">Automatic auto-rikshaw, canteen and cafeteria category mapping.</span>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <span className="text-[#00FF5F] font-bold shrink-0">✔</span>
                    <span className="text-gray-400">Suggests savings strategies instantly tailored to students.</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#222] pt-4">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Selected Preset details:</span>
                <p className="text-xs text-gray-400 mt-1 italic leading-relaxed">
                  "{SAMPLE_STATEMENTS.find((p) => p.id === selectedPresetId)?.description}"
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* LOADING STATE PLACEHOLDER */}
      {isAnalyzing && (
        <div className="max-w-7xl mx-auto px-6 py-6 transition-all">
          <div className="bg-[#161616] rounded-3xl border border-[#222] p-8 flex flex-col items-center justify-center space-y-4 text-center">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-4 border-gray-800 border-t-[#00FF5F] animate-spin" />
              <Sparkles className="absolute inset-0 m-auto h-6 w-6 text-[#00FF5F] animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">AI Engines are calculating metrics...</h3>
              <p className="text-xs text-gray-400 mt-1 max-w-md">
                We are processing individual line items, detecting merchant types for canteens/Chai tea vendors, mapping recurring subscriptions, and running budget optimization math. Hang tight!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CORE ANALYSIS METRIC CARDS */}
      <div className="max-w-7xl mx-auto px-6 py-6 scroll-mt-24" id="section-metrics">
        <div className="mb-6">
          <h2 className="text-3xl font-black text-white uppercase tracking-tight italic">
            Student State At-A-Glance
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Processed results based on active statement files.
          </p>
        </div>

        <MetricCards data={activeAnalysis} />
      </div>

      {/* AI GUIDED REALTIME INSIGHTS & CARS */}
      <div className="max-w-7xl mx-auto px-6 py-6" id="section-insights">
        <div className="rounded-[32px] border border-[#222] bg-[#161616] p-8">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                ★ Gemini Auditing Insights
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Highly personalized, budget-conscious warnings and savings hacks extracted for you.
              </p>
            </div>
            <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest text-gray-500 font-mono">
              AI Analysis Complete
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeAnalysis.insights.map((insight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl border border-[#222] bg-[#0d0d0d] p-5 flex gap-4 items-start hover:border-gray-800 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-[#00FF5F]/10 flex items-center justify-center shrink-0 text-[#00FF5F] text-xs font-black">
                  {idx + 1}
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI RECOMMENDATION</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {insight}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CATEGORY SPEND & DETAILS BENTO GRID */}
      <div className="max-w-7xl mx-auto px-6 py-6 scroll-mt-24" id="section-breakdowns">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: Category Outflow Breakdown */}
          <div className="lg:col-span-6 rounded-[32px] border border-[#222] bg-[#161616] p-8 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold uppercase tracking-tight text-white">
                  Spending Category Share
                </h3>
                <span className="text-[10px] bg-[#222] text-gray-400 font-mono font-bold px-2.5 py-1 rounded">
                  Aggregates
                </span>
              </div>

              <div className="space-y-5">
                {activeAnalysis.categories.map((cat, idx) => {
                  return (
                    <div key={cat.category} className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 font-bold text-gray-200">
                          <span className="p-1.5 rounded bg-gray-800 text-[#00FF5F] inline-flex">
                            {getCategoryIcon(cat.icon)}
                          </span>
                          {cat.category}
                        </span>
                        <div className="text-right">
                          <span className="font-bold text-white mr-2">₹{cat.amount.toLocaleString("en-IN")}</span>
                          <span className="text-[10px] text-gray-400 font-extrabold">{cat.percentage}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-[#222] rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-[#00FF5F] h-2 rounded-full transition-all duration-300"
                          style={{ width: `${cat.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom Aesthetic Chart replacement as per Bold Typography reference HTML */}
            <div className="mt-10 pt-6 border-t border-[#222]">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400">
                  Simulated Monthly Inflow/Outflow Trends
                </span>
                <span className="text-[10px] text-gray-500 font-mono">Last 5 Cycles</span>
              </div>

              <div className="h-32 w-full flex items-end gap-2 pt-2">
                {activeAnalysis.trends.map((t, idx) => {
                  const maxExpense = Math.max(...activeAnalysis.trends.map(x => x.expenses));
                  const percentageHeight = Math.max(10, Math.round((t.expenses / maxExpense) * 100));

                  return (
                    <div key={t.month} className="flex-1 flex flex-col items-center group cursor-pointer">
                      <div className="w-full bg-[#222] group-hover:bg-[#00FF5F] rounded-t-lg transition-all relative flex flex-col justify-end" style={{ height: `${percentageHeight}%` }}>
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[9px] font-bold py-1 px-1.5 rounded border border-[#222] whitespace-nowrap z-20">
                          Exp: ₹{t.expenses}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase mt-2 group-hover:text-white transition-colors">{t.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT: Food & Shopping Deep Drilldowns */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Food spending break down details */}
            <div className="rounded-[32px] border border-[#222] bg-[#161616] p-8">
              <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-1 flex items-center gap-2">
                <Utensils className="h-5 w-5 text-[#00FF5F]" />
                Food & Cafe Spend Audit
              </h3>
              <p className="text-[11px] text-gray-400 mb-6">
                Grouped high-frequency canteen orders, midnight Swiggy runs, and Tapri Chai tea bills.
              </p>

              <div className="space-y-4">
                {activeAnalysis.foodBreakdown.length > 0 ? (
                  activeAnalysis.foodBreakdown.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded-xl bg-[#0d0d0d] p-4 border border-[#222]">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#00FF5F]/15 flex items-center justify-center text-xs font-bold text-[#00FF5F]">
                          🍔
                        </span>
                        <div>
                          <span className="text-xs font-bold text-white block uppercase tracking-wide">{item.name}</span>
                          <span className="text-[10px] text-gray-500 font-bold block">{item.count} Transactions counted</span>
                        </div>
                      </div>
                      <span className="text-sm font-black text-white">
                        ₹{item.amount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500 italic">No food transaction details detected in statement.</p>
                )}
              </div>
            </div>

            {/* Shopping spending break down details */}
            <div className="rounded-[32px] border border-[#222] bg-[#161616] p-8">
              <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-1 flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-rose-400" />
                Shopping & Apparel Audit
              </h3>
              <p className="text-[11px] text-gray-400 mb-6">
                Personalized shopping logs (Myntra, Amazon retail orders, Zara fashion, college tools).
              </p>

              <div className="space-y-4">
                {activeAnalysis.shoppingBreakdown.length > 0 ? (
                  activeAnalysis.shoppingBreakdown.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded-xl bg-[#0d0d0d] p-4 border border-[#222]">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-rose-500/10 flex items-center justify-center text-xs font-bold text-rose-400">
                          🛍
                        </span>
                        <div>
                          <span className="text-xs font-bold text-white block uppercase tracking-wide">{item.name}</span>
                          <span className="text-[10px] text-gray-500 font-bold block">{item.count} Orders detected</span>
                        </div>
                      </div>
                      <span className="text-sm font-black text-rose-400">
                        ₹{item.amount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500 italic">No apparel or shopping items found in statement.</p>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* SUBSCRIPTIONS AUDIT & UPI RECURRING PEERS SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-6" id="section-subscriptions">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* SUBSCRIPTION LIST */}
          <div className="lg:col-span-7 rounded-[32px] border border-[#222] bg-[#161616] p-8">
            <h3 className="text-xl font-bold uppercase tracking-tight text-white flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#00FF5F]" />
              Subscription Audits & Optimization Hacks
            </h3>
            <p className="text-[11px] text-gray-400 mt-1 mb-6">
              Track automatic digital entertainment fees and apply clever sharing guidelines to save.
            </p>

            <div className="space-y-4">
              {activeAnalysis.subscriptions.length > 0 ? (
                activeAnalysis.subscriptions.map((sub) => (
                  <div key={sub.id} className="rounded-2xl border border-[#222] bg-[#0d0d0d] p-5 hover:border-gray-800 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#222]/55">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-[#222] rounded-xl flex items-center justify-center text-xs font-bold text-[#00FF5F]">
                          🍿
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white uppercase tracking-wide">{sub.name}</h4>
                          <span className="text-[10px] text-gray-500">Billing Cycle: {sub.billingCycle}</span>
                        </div>
                      </div>

                      <div className="text-right flex sm:block items-center justify-between">
                        <span className="text-[#00FF5F] font-extrabold block text-sm">₹{sub.amount}/mo</span>
                        <span className="text-[9px] bg-[#161616] text-[#00FF5F] font-bold uppercase px-2 py-0.5 rounded-full inline-block">
                          {sub.status}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 text-xs bg-[#161616] rounded-xl p-3 text-gray-300 border border-[#222] flex gap-2">
                      <span className="text-[#00FF5F] font-bold">💡 Hack:</span>
                      <span>{sub.suggestedAction}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-[#222] p-8 text-center text-gray-500 text-xs italic">
                  No active entertainment or utility subscriptions processed. Paste statements containing Spotify, Netflix or YouTube logs!
                </div>
              )}
            </div>
          </div>

          {/* UPI PEERS / TRANSACTION AGGREGATES */}
          <div className="lg:col-span-5 rounded-[32px] border border-[#222] bg-[#161616] p-8">
            <h3 className="text-xl font-bold uppercase tracking-tight text-white flex items-center gap-2">
              <Coins className="h-5 w-5 text-sky-400" />
              Top UPI Peers & Contacts
            </h3>
            <p className="text-[11px] text-gray-400 mt-1 mb-6">
              Who you transfer or split pocket cash with most frequently.
            </p>

            <div className="space-y-4">
              {activeAnalysis.upiPeers.map((peer, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-2xl bg-[#0d0d0d] p-4 border border-[#222] hover:border-gray-800 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold uppercase text-white">
                      {peer.peer.substring(0, 2)}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block uppercase tracking-wide">{peer.peer}</span>
                      <span className="text-[10px] text-gray-400 block font-bold uppercase font-mono tracking-wider">
                        {peer.txCount} Trx • {peer.type}
                      </span>
                    </div>
                  </div>

                  <span className={`text-sm font-black ${peer.type === "received" ? "text-[#00FF5F]" : "text-rose-400"}`}>
                    {peer.type === "received" ? "+" : "-"}₹{peer.amount.toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* WEALTH COMPOUNDER & BUDGET SIMULATOR INTERACTIVE DOCKS */}
      <div className="max-w-7xl mx-auto px-6 py-6 scroll-mt-24" id="section-compounding">
        <div className="space-y-8">
          <BudgetSimulator data={activeAnalysis} />
          <SipCalculator />
        </div>
      </div>

      {/* TRANSACTION HISTORIC LEDGER */}
      <div className="max-w-7xl mx-auto px-6 py-6" id="section-ledger">
        <div className="rounded-[32px] border border-[#222] bg-[#161616] p-8 shadow-xl">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#222]">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                All Extracted Transactions Ledger
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Found <strong>{filteredTransactions.length}</strong> items of {activeAnalysis.transactions.length} total processed. Use the tabs to audit.
              </p>
            </div>

            {/* Inflow vs Outflow Ledger tabs */}
            <div className="flex gap-1.5 bg-[#0d0d0d] p-1.5 rounded-xl border border-[#222]">
              <button
                onClick={() => setTxTypeFilter("All")}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${
                  txTypeFilter === "All" ? "bg-[#00FF5F] text-black font-extrabold" : "text-gray-400 hover:text-white"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setTxTypeFilter("debit")}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${
                  txTypeFilter === "debit" ? "bg-rose-500/10 text-rose-400 font-extrabold" : "text-gray-400 hover:text-white"
                }`}
              >
                Debits
              </button>
              <button
                onClick={() => setTxTypeFilter("credit")}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${
                  txTypeFilter === "credit" ? "bg-[#00FF5F]/10 text-[#00FF5F] font-extrabold" : "text-gray-400 hover:text-white"
                }`}
              >
                Credits
              </button>
            </div>
          </div>

          {/* Search bar and Filters dock */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6">
            <div className="md:col-span-8 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search description, merchant name or category (e.g. Chai, Zomato, SBI, Myntra)..."
                className="w-full bg-[#0d0d0d] rounded-xl pl-10 pr-4 py-3.5 text-xs text-white border border-[#222] focus:outline-hidden focus:border-gray-700"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={activeCategoryFilter}
                onChange={(e) => setActiveCategoryFilter(e.target.value)}
                className="w-full bg-[#0d0d0d] rounded-xl px-4 py-3.5 text-xs text-white border border-[#222] focus:outline-hidden"
              >
                <option value="All">All Categories Filter</option>
                <option value="Food">Food</option>
                <option value="Shopping">Shopping</option>
                <option value="Subscriptions">Subscriptions</option>
                <option value="Investments (SIP)">Investments (SIP)</option>
                <option value="Pocket Money">Pocket Money</option>
                <option value="Travel & Transport">Travel & Transport</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Table list */}
          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#222] bg-[#0d0d0d]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#222] text-[10px] font-bold uppercase tracking-widest text-gray-500 bg-[#161616]/30">
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Transaction / Merchant Description</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4 text-right">Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222]/60 text-xs">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-[#161616]/20 transition-all group">
                      <td className="px-5 py-4 font-mono text-gray-400 whitespace-nowrap">
                        {tx.date}
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-semibold text-white group-hover:text-[#00FF5F] transition-colors">{tx.description}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161616] text-gray-300 rounded-lg text-[9px] font-bold uppercase tracking-wider border border-[#222]">
                          {tx.category}
                        </span>
                      </td>
                      <td className={`px-5 py-4 text-right font-mono font-bold text-sm ${tx.type === "credit" ? "text-[#00FF5F]" : "text-gray-200"}`}>
                        {tx.type === "credit" ? "+" : "-"}₹{tx.amount.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-5 py-12 text-center text-gray-500 italic">
                      No transactions match your search query or selected categorical filters. Try resetting terms!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-[#222] mt-20 pt-8 max-w-7xl mx-auto px-6 text-gray-500 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="font-extrabold uppercase tracking-widest text-[#00FF5F] text-[10px]">STUDENTVAULT.</p>
          <p className="mt-1">Crafted with Bold Typography visual layout & Gemini 3.5 models.</p>
        </div>
        <p className="text-[10px] uppercase font-mono">
          Last refreshed: May 2026 • Local sandboxed privacy guaranteed. No data is stored or shared.
        </p>
      </footer>

    </div>
  );
}
