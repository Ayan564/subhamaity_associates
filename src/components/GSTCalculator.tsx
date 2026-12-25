"use client";

import React, { useState } from "react";
import { Calculator, IndianRupee } from "lucide-react";
import GlassSelect, { type GlassSelectOption } from "@/components/GlassSelect";

const gstRateOptions: GlassSelectOption<number>[] = [
  { value: 5, label: "5% GST" },
  { value: 12, label: "12% GST" },
  { value: 18, label: "18% GST" },
  { value: 28, label: "28% GST" },
];

const gstModeOptions: GlassSelectOption<"add" | "remove">[] = [
  { value: "add", label: "Add GST (+)" },
  { value: "remove", label: "Remove GST (-)" },
];

export default function GSTCalculator() {
  const [amount, setAmount] = useState<number>(10000);
  const [rate, setRate] = useState<number>(18);
  const [action, setAction] = useState<"add" | "remove">("add");

  const safeAmount = Number.isFinite(amount) && amount >= 0 ? amount : 0;

  const gstAmount =
    action === "add"
      ? (safeAmount * rate) / 100
      : safeAmount - safeAmount * (100 / (100 + rate));

  const netAmount = action === "add" ? safeAmount : safeAmount - gstAmount;
  const totalAmount = action === "add" ? safeAmount + gstAmount : safeAmount;

  return (
    <div className="relative z-10 bg-white/85 dark:bg-[#0C1D33]/85 backdrop-blur-xl rounded-2xl p-5 sm:p-7 border border-white dark:border-white/10 shadow-[0_12px_32px_-12px_rgba(11,37,69,0.12)] dark:shadow-[0_16px_36px_-14px_rgba(2,6,23,0.65)]">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-[#0B2545] dark:bg-sky-500/20 text-white dark:text-sky-300 border border-transparent dark:border-sky-400/25 rounded-xl shadow-xs shrink-0">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#0B2545] dark:text-white leading-tight">
            Quick GST Calculator
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Add or remove GST instantly
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="gst-amount"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
          >
            Amount
          </label>
          <div className="relative">
            <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              id="gst-amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={amount === 0 ? "" : amount}
              onChange={(e) =>
                setAmount(e.target.value === "" ? 0 : Number(e.target.value))
              }
              className="glass-input w-full min-h-[46px] pl-9 pr-4 py-2.5 rounded-xl text-base sm:text-sm font-semibold text-[#0B2545] dark:text-slate-100"
              placeholder="0"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-3">
          <GlassSelect
            id="gst-rate"
            label="GST Rate"
            value={rate}
            options={gstRateOptions}
            onChange={setRate}
          />
          <GlassSelect
            id="gst-action"
            label="Mode"
            value={action}
            options={gstModeOptions}
            onChange={setAction}
          />
        </div>

        <div className="mt-5 p-4 rounded-xl bg-[#0B2545]/[0.04] dark:bg-white/[0.05] border border-[#0B2545]/8 dark:border-white/10 space-y-2.5 text-sm">
          <div className="flex justify-between gap-3 text-slate-600 dark:text-slate-300">
            <span>Net Amount</span>
            <span className="font-semibold text-slate-800 dark:text-slate-100 tabular-nums">
              ₹{netAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between gap-3 text-slate-600 dark:text-slate-300">
            <span>GST ({rate}%)</span>
            <span className="font-semibold text-[#0E4D7B] dark:text-sky-300 tabular-nums">
              ₹{gstAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center gap-3 text-base font-extrabold text-[#0B2545] dark:text-white pt-2.5 border-t border-slate-200/80 dark:border-white/10">
            <span>Total Amount</span>
            <span className="tabular-nums">₹{totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
