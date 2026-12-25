import React from "react";
import { Target, Shield, Users, Lightbulb, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function About() {
  const reasons = [
    {
      title: "5+ Years of Expertise",
      description:
        "Proven track record in tax advisory, accounting, and business registrations.",
      icon: <Shield className="w-5 h-5 text-[#0E4D7B] dark:text-sky-300" />,
    },
    {
      title: "Tailored Financial Solutions",
      description:
        "Every filing and compliance plan is structured around your business model.",
      icon: <Target className="w-5 h-5 text-[#0E4D7B] dark:text-sky-300" />,
    },
    {
      title: "Client-Centric Guidance",
      description:
        "Direct communication with clear timelines so nothing falls through the cracks.",
      icon: <Users className="w-5 h-5 text-[#0E4D7B] dark:text-sky-300" />,
    },
    {
      title: "Modern Digital Workflows",
      description:
        "Updated e-filing systems designed for speed, accuracy, and data privacy.",
      icon: <Lightbulb className="w-5 h-5 text-[#0E4D7B] dark:text-sky-300" />,
    },
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-24 relative bg-white/45 dark:bg-[#071426]/50 border-y border-slate-200/60 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0E4D7B] dark:text-sky-300 bg-[#0E4D7B]/8 dark:bg-sky-400/10 px-3.5 py-1.5 rounded-full border border-[#0E4D7B]/15 dark:border-sky-400/20">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight leading-tight">
              Unlocking Growth with Expert Financial Guidance.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              At{" "}
              <span className="font-bold text-[#0B2545] dark:text-white">
                {siteConfig.name}
              </span>
              , we partner with entrepreneurs, traders, and professionals across
              Purba Medinipur and West Bengal to simplify tax, accounting, and
              regulatory registrations.
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              From proactive tax planning and timely returns to entity setup and
              ongoing bookkeeping support, we take the administrative burden off
              your team.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass-panel rounded-2xl p-5">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white">
                  500+
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                  Businesses Assisted
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0E4D7B] dark:text-sky-300">
                  5+
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                  Years Experience
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div id="why-us" className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-[#0B2545] dark:text-white">
                Why Choose Us?
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                Reliable compliance backed by accessible, responsive support.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.map((reason) => (
                <div
                  key={reason.title}
                  className="bg-white/75 dark:bg-white/[0.06] backdrop-blur-md p-5 rounded-2xl border border-white dark:border-white/10 shadow-xs flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0E4D7B]/10 dark:bg-sky-400/12 flex items-center justify-center">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2545] dark:text-white mb-1">
                      {reason.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 bg-[#0B2545]/[0.04] dark:bg-white/[0.05] p-4 rounded-xl border border-[#0B2545]/10 dark:border-white/10">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-700 dark:text-emerald-400 shrink-0" />
                Registered financial &amp; tax service provider.
              </span>
              <span className="font-bold text-[#0B2545] dark:text-white select-all sm:text-right">
                GSTIN: {siteConfig.gstin}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
