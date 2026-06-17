import React from "react";
import { ArrowUpRight, ArrowDownRight, TrendingUp, Percent, Coins } from "lucide-react";
import { motion } from "motion/react";
import { StatementAnalysis } from "../types";

interface MetricCardsProps {
  data: StatementAnalysis;
}

export default function MetricCards({ data }: MetricCardsProps) {
  const { totalIncome, totalExpenses, netSavings, savingsRate } = data;

  const cards = [
    {
      id: "metric-income",
      title: "Total Inflow (Credits / UPI Received)",
      value: `₹${totalIncome.toLocaleString("en-IN")}`,
      sub: "Pocket money + Gig stipends",
      icon: ArrowUpRight,
      color: "border-[#222] bg-[#161616] text-white",
      valueColor: "text-[#00FF5F]",
      iconBg: "bg-[#00FF5F]/10 text-[#00FF5F]",
    },
    {
      id: "metric-expenses",
      title: "Total Outflow (Debits / Spent)",
      value: `₹${totalExpenses.toLocaleString("en-IN")}`,
      sub: "Food + Subscriptions + Shopping",
      icon: ArrowDownRight,
      color: "border-[#222] bg-[#161616] text-white",
      valueColor: "text-rose-400",
      iconBg: "bg-rose-500/10 text-rose-400",
    },
    {
      id: "metric-savings",
      title: "Net Unspent Savings",
      value: `₹${netSavings.toLocaleString("en-IN")}`,
      sub: "Retained pocket money surplus",
      icon: Coins,
      color: "border-[#222] bg-[#161616] text-white",
      valueColor: "text-sky-400",
      iconBg: "bg-sky-500/10 text-sky-400",
    },
    {
      id: "metric-rate",
      title: "Student Savings Rate",
      value: `${savingsRate}%`,
      sub: savingsRate > 25 ? "Excellent! Above average" : "Lower than average college rate",
      icon: Percent,
      color: "border-[#222] bg-[#161616] text-white",
      valueColor: "text-violet-400",
      iconBg: "bg-violet-500/10 text-violet-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" id="metric-cards-container">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            whileHover={{ scale: 1.02, y: -2 }}
            id={card.id}
            className={`flex flex-col justify-between rounded-3xl border p-6 transition-all ${card.color}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                {card.title}
              </span>
              <div className={`rounded-xl p-2 shrink-0 ${card.iconBg}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-5">
              <h3 className={`text-4xl font-extrabold tracking-tight ${card.valueColor}`}>
                {card.value}
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                {card.sub}
              </p>
            </div>
            {card.id === "metric-rate" && (
              <div className="mt-4 w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-[#00FF5F] h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, savingsRate))}%` }}
                />
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
