"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/siteConfig";

export default function WhatsAppFAB() {
  const whatsappUrl = getWhatsAppUrl(
    "Hello Subha Maity & Associates, I need quick assistance.",
  );

  return (
    <div className="hidden md:block fixed bottom-6 right-6 z-[95] group">
      <div className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#0E4D7B]/25 blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center gap-3 bg-[#0B2545]/92 backdrop-blur-xl text-white pl-2 pr-5 py-2 rounded-full border border-white/15 shadow-[0_14px_34px_-8px_rgba(6,19,37,0.5)] hover:-translate-y-0.5 hover:border-emerald-400/50 transition-all duration-200"
        aria-label="Chat on WhatsApp"
      >
        <div className="bg-emerald-600 text-white p-2.5 rounded-full group-hover:scale-105 transition-transform">
          <MessageSquare className="w-5 h-5" />
        </div>

        <div className="flex flex-col">
          <span className="text-[11px] font-semibold text-emerald-300 leading-none mb-0.5">
            Quick Support
          </span>
          <span className="text-sm font-bold text-white leading-none">
            WhatsApp Us
          </span>
        </div>
      </a>
    </div>
  );
}
