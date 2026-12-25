import React from "react";
import Link from "next/link";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";
import BrandLogo from "@/components/BrandLogo";
import {
  ArrowRight,
  Calculator,
  ShieldCheck,
  Lock,
  Award,
  FileCheck,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
} from "lucide-react";

export default function Hero() {
  const whatsappUrl = getWhatsAppUrl();

  const trustBadges = [
    { icon: ShieldCheck, label: "Govt. Authorized Intermediary" },
    { icon: Lock, label: "Confidential Data Handling" },
    { icon: FileCheck, label: "Accurate Statutory Filings" },
    { icon: Award, label: "5+ Years Advisory Experience" },
  ];

  return (
    <div className="relative py-8 sm:py-12 lg:py-16 overflow-hidden">
      {/* Ambient glass orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#0E4D7B]/12 dark:bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-28 w-[380px] h-[380px] rounded-full bg-teal-700/10 dark:bg-teal-500/12 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Bold Hero Brand Identity */}
            <div className="flex justify-center lg:justify-start mb-6">
              <div className="inline-flex items-center px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl glass-panel">
                <BrandLogo size="hero" showSubtitle priority />
              </div>
            </div>

            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 px-4 py-2 rounded-full bg-white/75 dark:bg-white/[0.06] backdrop-blur-md border border-slate-200/80 dark:border-white/12 shadow-xs mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              <span className="text-xs font-bold text-[#0B2545] dark:text-slate-100 tracking-wide">
                Govt. Authorized Tax Intermediary
              </span>
              <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">
                |
              </span>
              <span className="text-xs font-semibold text-[#0E4D7B] dark:text-sky-300 select-all">
                GSTIN: {siteConfig.gstin}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0B2545] dark:text-white tracking-tight leading-[1.12] mb-5">
              Smart Financial Solutions{" "}
              <span className="text-[#0E4D7B] dark:text-sky-400 block sm:inline">
                For Growing Businesses.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              From GST registration and ITR filing to company incorporation and
              compliance advisory in Contai, West Bengal—{" "}
              <strong className="font-semibold text-[#0B2545] dark:text-white">
                {siteConfig.name}
              </strong>{" "}
              manages the regulatory details so you can stay focused on growth.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#0B2545] hover:bg-[#0E4D7B] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-[#061325] font-bold text-sm sm:text-base transition-all shadow-[0_12px_28px_-10px_rgba(11,37,69,0.55)] hover:-translate-y-0.5"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#calculator"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-white/75 dark:bg-white/[0.06] backdrop-blur-md hover:bg-white dark:hover:bg-white/[0.12] text-[#0B2545] dark:text-white border border-slate-300/70 dark:border-white/15 font-bold text-sm sm:text-base transition-all shadow-xs hover:-translate-y-0.5"
              >
                <Calculator className="w-4 h-4 text-[#0E4D7B] dark:text-sky-300" />
                <span>GST Calculator</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Direct Contact Glass Card */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
              <div
                className="absolute top-0 inset-x-0 h-1"
                style={{
                  background:
                    "linear-gradient(90deg, #0E4D7B 0%, #0E4D7B 60%, #F37021 60%, #F37021 80%, #4DB83C 80%, #4DB83C 100%)",
                }}
              />

              <div className="flex items-start justify-between gap-3 mb-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#0E4D7B] dark:text-sky-300">
                    Direct Consultation
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] dark:text-white mt-1">
                    Speak With Our Team
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50/90 dark:bg-emerald-500/15 border border-emerald-200/80 dark:border-emerald-400/25 px-2.5 py-1 rounded-full shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  Available
                </span>
              </div>

              <div className="space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between gap-3 w-full px-4 py-3.5 rounded-2xl bg-[#0B2545] hover:bg-[#0E4D7B] dark:bg-[#0E4D7B] dark:hover:bg-[#165E91] text-white transition-all shadow-md group"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-white/12 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-white" />
                    </span>
                    <span className="text-left min-w-0">
                      <span className="block text-[11px] font-medium text-slate-300 leading-none mb-1">
                        Call Directly
                      </span>
                      <span className="block text-sm sm:text-base font-extrabold tracking-tight">
                        {siteConfig.phoneDisplay}
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform shrink-0" />
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 w-full px-4 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white transition-all shadow-md group"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4 h-4 text-white" />
                    </span>
                    <span className="text-left min-w-0">
                      <span className="block text-[11px] font-medium text-emerald-100 leading-none mb-1">
                        Quick WhatsApp Chat
                      </span>
                      <span className="block text-sm sm:text-base font-extrabold">
                        Message on WhatsApp
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-emerald-100 group-hover:translate-x-1 transition-transform shrink-0" />
                </a>
              </div>

              <div className="mt-5 pt-5 border-t border-slate-200/70 dark:border-white/10 space-y-3 text-sm">
                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-3 text-slate-700 dark:text-slate-200 hover:text-[#0E4D7B] dark:hover:text-sky-300 transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#0E4D7B]/8 dark:bg-sky-400/12 flex items-center justify-center shrink-0 group-hover:bg-[#0E4D7B]/15 dark:group-hover:bg-sky-400/20">
                    <Mail className="w-4 h-4 text-[#0E4D7B] dark:text-sky-300" />
                  </span>
                  <span className="font-medium break-all">
                    {siteConfig.email}
                  </span>
                </a>

                <a
                  href={siteConfig.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-slate-700 dark:text-slate-200 hover:text-[#0E4D7B] dark:hover:text-sky-300 transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#0E4D7B]/8 dark:bg-sky-400/12 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#0E4D7B]/15 dark:group-hover:bg-sky-400/20">
                    <MapPin className="w-4 h-4 text-[#0E4D7B] dark:text-sky-300" />
                  </span>
                  <span className="text-xs sm:text-[13px] leading-relaxed">
                    {siteConfig.fullAddress}
                  </span>
                </a>

                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-white/[0.05] border border-slate-200/70 dark:border-white/10 text-xs">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">
                    GSTIN
                  </span>
                  <span className="font-bold text-[#0B2545] dark:text-white tracking-wider select-all">
                    {siteConfig.gstin}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200/70 dark:border-white/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white/55 dark:bg-white/[0.05] backdrop-blur-md border border-white/80 dark:border-white/10 shadow-xs"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0E4D7B]/10 dark:bg-sky-400/12 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#0E4D7B] dark:text-sky-300" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
