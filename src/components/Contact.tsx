"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Navigation,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const whatsappUrl = getWhatsAppUrl();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(form);
    formData.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        form.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#07162B] text-slate-300 relative overflow-hidden border-t border-white/10"
    >
      <div className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[780px] h-[320px] bg-[#0E4D7B]/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-14">
          {/* Contact Details */}
          <div className="space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-4 tracking-tight">
                Ready to Streamline Your Taxes?
              </h2>
              <p className="text-slate-400 text-base leading-relaxed max-w-md">
                Call, message on WhatsApp, email us, or visit our Satmile office
                for GST, ITR, and business registration assistance.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={siteConfig.phoneHref}
                className="glass-panel-dark rounded-2xl p-5 hover:bg-white/[0.08] hover:border-sky-400/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0E4D7B]/40 border border-sky-400/20 flex items-center justify-center mb-3">
                  <Phone className="w-4 h-4 text-sky-300" />
                </div>
                <p className="text-xs text-slate-400 mb-0.5">Call Directly</p>
                <p className="text-white font-bold text-base group-hover:text-sky-300 transition-colors">
                  {siteConfig.phoneDisplay}
                </p>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel-dark rounded-2xl p-5 hover:bg-emerald-900/25 hover:border-emerald-400/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-700/35 border border-emerald-400/25 flex items-center justify-center mb-3">
                  <MessageSquare className="w-4 h-4 text-emerald-300" />
                </div>
                <p className="text-xs text-slate-400 mb-0.5">WhatsApp Chat</p>
                <p className="text-white font-bold text-base group-hover:text-emerald-300 transition-colors">
                  Start Instant Chat
                </p>
              </a>
            </div>

            <div className="space-y-4">
              <div className="glass-panel-dark rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0E4D7B]/40 border border-sky-400/20 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-sky-300" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-white font-bold text-sm mb-0.5">
                    Email Address
                  </h3>
                  <a
                    href={siteConfig.emailHref}
                    className="text-slate-300 hover:text-sky-300 transition-colors text-sm break-all"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="glass-panel-dark rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0E4D7B]/40 border border-sky-400/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-sky-300" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm mb-0.5">
                    Head Office
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {siteConfig.addressLine1}
                    <br />
                    {siteConfig.addressLine2}
                  </p>
                </div>
              </div>

              <div className="glass-panel-dark rounded-2xl px-5 py-3.5 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  Registered GSTIN
                </span>
                <span className="text-sm font-bold text-white tracking-wider select-all">
                  {siteConfig.gstin}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form — adapts to light or dark mode */}
          <div className="bg-white/95 dark:bg-[#0C1D33]/92 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-2xl border border-white dark:border-white/12 text-slate-900 dark:text-slate-100">
            <h3 className="text-2xl font-bold text-[#0B2545] dark:text-white mb-1.5">
              Send us a message
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Share your query and our team will reach back shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="hidden"
                name="subject"
                value={`New Inquiry from ${siteConfig.name} Website`}
              />
              <input
                type="hidden"
                name="from_name"
                value={`${siteConfig.name} Website`}
              />
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="glass-input w-full px-4 py-3 rounded-xl text-base sm:text-sm text-slate-900 dark:text-slate-100"
                  placeholder="Your full name"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    className="glass-input w-full px-4 py-3 rounded-xl text-base sm:text-sm text-slate-900 dark:text-slate-100"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="glass-input w-full px-4 py-3 rounded-xl text-base sm:text-sm text-slate-900 dark:text-slate-100"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  How can we help?
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  className="glass-input w-full px-4 py-3 rounded-xl text-base sm:text-sm text-slate-900 dark:text-slate-100 resize-none"
                  placeholder="I need assistance with GST registration / ITR filing..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 h-12 bg-[#0B2545] hover:bg-[#0E4D7B] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-[#061325] font-bold text-sm rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_12px_28px_-10px_rgba(11,37,69,0.55)]"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {submitStatus === "success" && (
                <div className="flex items-center gap-2 p-3.5 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 rounded-xl border border-emerald-200 dark:border-emerald-400/25 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <p>Message sent successfully. We will contact you soon.</p>
                </div>
              )}
              {submitStatus === "error" && (
                <div className="flex items-center gap-2 p-3.5 bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-300 rounded-xl border border-red-200 dark:border-red-400/25 text-sm font-medium">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p>
                    Could not submit right now. Please call or WhatsApp us
                    directly.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Official Google Maps Embed */}
        <div className="w-full h-[360px] sm:h-[430px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-slate-900">
          <iframe
            src={siteConfig.mapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title={`${siteConfig.name} Office Location`}
            className="w-full h-full dark:brightness-90 dark:contrast-105"
          />

          <div className="hidden sm:flex absolute bottom-6 left-6 max-w-md bg-[#061325]/88 backdrop-blur-xl p-5 rounded-2xl border border-white/15 shadow-2xl items-center justify-between gap-4 z-10">
            <div className="space-y-1 min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300">
                Office Location
              </span>
              <h4 className="text-white font-bold text-base truncate">
                {siteConfig.name}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {siteConfig.fullAddress}
              </p>
            </div>

            <a
              href={siteConfig.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0E4D7B] hover:bg-sky-700 text-white p-3 rounded-xl transition-all shadow-lg shrink-0 flex items-center justify-center"
              aria-label="Open directions in Google Maps"
            >
              <Navigation className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
