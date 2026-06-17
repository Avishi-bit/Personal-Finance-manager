import React, { useState } from "react";
import { TrendingUp, Award, Coins } from "lucide-react";
import { motion } from "motion/react";

export default function SipCalculator() {
  const [monthlySip, setMonthlySip] = useState<number>(1000);
  const [expectedReturn, setExpectedReturn] = useState<number>(15);
  const [years, setYears] = useState<number>(5);

  // Future Value Formula for SIP (Ordinary Annuity formula)
  const i = expectedReturn / 12 / 100;
  const n = years * 12;

  const totalInvested = monthlySip * n;
  const futureValue = i > 0
    ? monthlySip * (((Math.pow(1 + i, n) - 1) / i) * (1 + i))
    : totalInvested;

  const returnsEarned = Math.max(0, futureValue - totalInvested);
  const formattedInvestment = Math.round(totalInvested).toLocaleString("en-IN");
  const formattedReturns = Math.round(returnsEarned).toLocaleString("en-IN");
  const formattedTotal = Math.round(futureValue).toLocaleString("en-IN");

  const returnRatio = (returnsEarned / (futureValue || 1)) * 100;

  return (
    <div className="rounded-[32px] border border-[#222] bg-[#161616] p-8 text-white shadow-xl" id="sip-calculator-root">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#222] pb-6 gap-4">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#00FF5F]" />
            SIP & WEALTH COMPOUNDER
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            See how recurringly investing a small fraction of your UPI allowance compounds into major wealth
          </p>
        </div>
        <span className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-[#00FF5F]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#00FF5F]">
          <Award className="h-3.5 w-3.5" /> High Compound
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Sliders Side */}
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#0d0d0d] p-5 border border-[#222]">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-3">
              <span className="text-gray-400">Monthly SIP budget</span>
              <span className="text-[#00FF5F] text-lg font-extrabold">₹{monthlySip.toLocaleString("en-IN")}</span>
            </div>
            <input
              id="slider-sip"
              type="range"
              min="200"
              max="10000"
              step="100"
              value={monthlySip}
              onChange={(e) => setMonthlySip(Number(e.target.value))}
              className="w-full h-1 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#00FF5F] focus:outline-hidden"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-bold mt-2 uppercase tracking-widest">
              <span>₹200</span>
              <span>₹5,000 (Avg)</span>
              <span>₹10,000</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0d0d0d] p-5 border border-[#222]">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-3">
              <span className="text-gray-400">Expected Annual Returns</span>
              <span className="text-[#00FF5F] text-lg font-extrabold">{expectedReturn}%</span>
            </div>
            <input
              id="slider-return"
              type="range"
              min="8"
              max="25"
              step="0.5"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full h-1 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#00FF5F] focus:outline-hidden"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-bold mt-2 uppercase tracking-widest">
              <span>8% Cons</span>
              <span>15% Equity/MF</span>
              <span>25% Growth</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0d0d0d] p-5 border border-[#222]">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-3">
              <span className="text-gray-400">Time Horizon</span>
              <span className="text-[#00FF5F] text-lg font-extrabold">{years} {years === 1 ? "Year" : "Years"}</span>
            </div>
            <input
              id="slider-horizon"
              type="range"
              min="1"
              max="15"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#00FF5F] focus:outline-hidden"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-bold mt-2 uppercase tracking-widest">
              <span>1 Year</span>
              <span>5 Years</span>
              <span>15 Years</span>
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#00FF5F] text-black p-6 transition-all shadow-md">
          <div className="space-y-4">
            <h4 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-black/70">
              Future Estimated Portfolio
            </h4>
            <div className="text-5xl font-black text-black tracking-tighter">
              ₹{formattedTotal}
            </div>

            <div className="pt-4 grid grid-cols-2 gap-4 border-t border-black/10">
              <div>
                <span className="text-[10px] uppercase font-bold text-black/60 tracking-wider">Total Invested</span>
                <p className="text-lg font-black text-black">₹{formattedInvestment}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-black/60 tracking-wider">Compound Profit</span>
                <p className="text-lg font-black text-black">₹{formattedReturns}</p>
              </div>
            </div>
          </div>

          {/* Interactive Stacked Progress Bar */}
          <div className="space-y-2 mt-6">
            <div className="flex justify-between text-[10px] font-bold text-black uppercase tracking-wider">
              <span>Principal: {Math.round(100 - returnRatio)}%</span>
              <span>Gain: {Math.round(returnRatio)}%</span>
            </div>
            <div className="w-full h-3.5 bg-black/15 rounded-full overflow-hidden flex p-0.5">
              <div
                className="bg-black/70 h-full rounded-l-full transition-all duration-300"
                style={{ width: `${100 - returnRatio}%` }}
              />
              <div
                className="bg-white h-full rounded-r-full transition-all duration-300"
                style={{ width: `${returnRatio}%` }}
              />
            </div>
          </div>

          <div className="mt-5 bg-black/5 rounded-xl p-3 text-[11px] text-black/90 font-medium flex gap-2 items-start border border-black/10">
            <Coins className="h-4 w-4 text-black shrink-0 mt-0.5" />
            <span>
              <strong>Skip extra Chai Math:</strong> Investing just <strong>₹1,000/month</strong> (₹30/day) at 15% estimated CAGR grows to <strong>₹8.9 Lakhs</strong> in 15 years!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
