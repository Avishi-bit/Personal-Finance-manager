import React, { useState, useEffect } from "react";
import { AlertTriangle, Check, Sliders, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { StatementAnalysis } from "../types";

interface BudgetSimulatorProps {
  data: StatementAnalysis;
}

export default function BudgetSimulator({ data }: BudgetSimulatorProps) {
  // Pull actual spending from categories array
  const foodSpend = data.categories.find((c) => c.category === "Food")?.amount || 0;
  const shoppingSpend = data.categories.find((c) => c.category === "Shopping")?.amount || 0;
  const subscriptionSpend = data.categories.find((c) => c.category === "Subscriptions")?.amount || 0;
  const transportSpend = data.categories.find((c) => c.category === "Travel & Transport")?.amount || 0;

  // Initialize interactive sliders with sensible student defaults
  const [foodLimit, setFoodLimit] = useState<number>(1500);
  const [shoppingLimit, setShoppingLimit] = useState<number>(2000);
  const [subLimit, setSubLimit] = useState<number>(500);
  const [transportLimit, setTransportLimit] = useState<number>(600);

  // Sync limits when data changes to prevent illogical starting parameters
  useEffect(() => {
    setFoodLimit(Math.max(1200, Math.round(foodSpend * 1.25)));
    setShoppingLimit(Math.max(1500, Math.round(shoppingSpend * 1.1)));
    setSubLimit(Math.max(300, Math.round(subscriptionSpend * 1.5)));
    setTransportLimit(Math.max(400, Math.round(transportSpend * 1.3)));
  }, [data]);

  const budgets = [
    {
      category: "Food & Eating Out",
      spent: foodSpend,
      limit: foodLimit,
      setLimit: setFoodLimit,
      progressColor: foodSpend > foodLimit ? "bg-rose-500" : foodSpend > foodLimit * 0.85 ? "bg-amber-400" : "bg-[#00FF5F]",
      description: "College campus tea/tapri + Swiggy Midnight snacks",
      step: 100,
      min: 200,
      max: 5000,
    },
    {
      category: "Shopping & Apparel",
      spent: shoppingSpend,
      limit: shoppingLimit,
      setLimit: setShoppingLimit,
      progressColor: shoppingSpend > shoppingLimit ? "bg-rose-500" : shoppingSpend > shoppingLimit * 0.85 ? "bg-amber-400" : "bg-[#00FF5F]",
      description: "Myntra orders, Zara sales & fashion spending",
      step: 200,
      min: 500,
      max: 8000,
    },
    {
      category: "Subscriptions Block",
      spent: subscriptionSpend,
      limit: subLimit,
      setLimit: setSubLimit,
      progressColor: subscriptionSpend > subLimit ? "bg-rose-500" : subscriptionSpend > subLimit * 0.85 ? "bg-amber-400" : "bg-[#00FF5F]",
      description: "Netflix, Spotify Premium, YouTube premium",
      step: 50,
      min: 100,
      max: 2000,
    },
    {
      category: "Travel & Rickshaws",
      spent: transportSpend,
      limit: transportLimit,
      setLimit: setTransportLimit,
      progressColor: transportSpend > transportLimit ? "bg-rose-500" : transportSpend > transportLimit * 0.85 ? "bg-amber-400" : "bg-[#00FF5F]",
      description: "Uber rides, local campus sharing autos, metros",
      step: 50,
      min: 100,
      max: 3000,
    },
  ];

  const totalSpent = foodSpend + shoppingSpend + subscriptionSpend + transportSpend;
  const totalLimit = foodLimit + shoppingLimit + subLimit + transportLimit;
  const overBudgetItems = budgets.filter((b) => b.spent > b.limit).length;

  return (
    <div className="rounded-[32px] border border-[#222] bg-[#161616] p-8 text-white shadow-xl" id="budget-simulator-root">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#222] pb-6 gap-4">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <Sliders className="h-5 w-5 text-[#00FF5F]" />
            BUDGET TARGETS & SPENDING BOUNDARIES
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Test and assign safe monthly limits to restrain high-frequency student spend triggers
          </p>
        </div>
        <div className="self-start sm:self-auto flex items-center gap-2">
          {overBudgetItems > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-rose-400">
              <AlertTriangle className="h-3 w-3" /> {overBudgetItems} LIMITS BREACHED
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#00FF5F]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#00FF5F]">
              <Check className="h-3 w-3" /> SAFE GUARDRAILS
            </span>
          )}
        </div>
      </div>

      {/* Main Budget Blocks */}
      <div className="mt-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {budgets.map((item) => {
            const ratio = (item.spent / (item.limit || 1)) * 100;
            const isBreached = item.spent > item.limit;

            return (
              <div key={item.category} className="rounded-2xl border border-[#222] bg-[#0d0d0d] p-6 hover:border-gray-800 transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-base font-bold text-white uppercase tracking-tight">{item.category}</h4>
                    <p className="text-[11px] text-gray-400 mt-1">{item.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[9px] font-extrabold text-gray-500 block uppercase tracking-wider">Spent vs Limit</span>
                    <span className="text-xs font-bold text-gray-300">
                      ₹{item.spent.toLocaleString("en-IN")} / <span className="text-[#00FF5F]">₹{item.limit}</span>
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-5">
                  <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">
                    <span>USAGE: {Math.round(ratio)}%</span>
                    {isBreached && (
                      <span className="text-rose-400 font-extrabold flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" /> EXCEEDED BY ₹{Math.round(item.spent - item.limit)}
                      </span>
                    )}
                  </div>
                  <div className="w-full bg-[#222] rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${item.progressColor}`}
                      style={{ width: `${Math.min(100, Math.max(0, ratio))}%` }}
                    />
                  </div>
                </div>

                {/* Interactive Limit Slider */}
                <div className="mt-5 pt-4 border-t border-[#222] flex items-center gap-3">
                  <span className="text-[10px] text-gray-400 font-extrabold whitespace-nowrap uppercase tracking-wider">ADJUST BOUNDARY:</span>
                  <input
                    type="range"
                    min={item.min}
                    max={item.max}
                    step={item.step}
                    value={item.limit}
                    onChange={(e) => item.setLimit(Number(e.target.value))}
                    className="w-full h-1 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#00FF5F] focus:outline-hidden"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Aggregate Budget Bar */}
        <div className="rounded-2xl border border-dashed border-[#222] bg-[#0d0d0d]/80 p-5 mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#00FF5F] flex items-center gap-2 uppercase tracking-widest">
                <Sparkles className="h-4 w-4" />
                SIMULATED COLLEGE GUARDRAIL DEFICIT
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                Total Allowed Target: <strong>₹{totalLimit.toLocaleString("en-IN")}</strong> vs. Simulated Spend: <strong>₹{totalSpent.toLocaleString("en-IN")}</strong>
              </p>
            </div>
            <div className="text-right">
              {totalSpent <= totalLimit ? (
                <span className="inline-flex px-3.5 py-1.5 bg-[#00FF5F]/10 text-[#00FF5F] rounded-full font-bold text-xs uppercase tracking-wider">
                  Remaining Margin: +₹{(totalLimit - totalSpent).toLocaleString("en-IN")}
                </span>
              ) : (
                <span className="inline-flex px-3.5 py-1.5 bg-rose-500/10 text-rose-400 rounded-full font-bold text-xs uppercase tracking-wider">
                  AGGREGATE DEFICIT: -₹{(totalSpent - totalLimit).toLocaleString("en-IN")}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
