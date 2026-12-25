"use client";

import React from "react";
import { Phone, MessageSquare, Mail } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";

export default function MobileContactBar() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-[90] px-3 pb-3 pt-2 pointer-events-none"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="pointer-events-auto grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#0B2545]/92 backdrop-blur-xl border border-white/15 shadow-[0_12px_32px_rgba(6,19,37,0.45)]">
        <a
          href={siteConfig.phoneHref}
          className="flex items-center justify-center gap-1.5 h-11 rounded-xl bg-white/10 active:bg-white/20 text-white text-xs font-bold transition-colors"
        >
          <Phone className="w-4 h-4 text-sky-300" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 h-11 rounded-xl bg-emerald-700 active:bg-emerald-600 text-white text-xs font-bold transition-colors shadow-sm"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <a
          href={siteConfig.emailHref}
          className="flex items-center justify-center gap-1.5 h-11 rounded-xl bg-white/10 active:bg-white/20 text-white text-xs font-bold transition-colors"
        >
          <Mail className="w-4 h-4 text-slate-300" />
          <span>Email Us</span>
        </a>
      </div>
    </div>
  );
}
