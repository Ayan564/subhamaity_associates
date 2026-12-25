import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  return (
    <footer className="bg-[#040D1A] text-slate-300 pt-16 pb-24 md:pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link
              href="/"
              className="inline-flex items-center focus:outline-none"
            >
              <BrandLogo variant="dark" size="footer" showSubtitle />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Trusted partner for tax consulting, GST compliance, company
              incorporation, and financial advisory in West Bengal.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5 select-all">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>GSTIN: {siteConfig.gstin}</span>
            </div>
          </div>

          {/* Contact Column */}
          <div className="md:justify-self-end">
            <h3 className="text-white font-bold text-base mb-5">Contact</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <span>
                  {siteConfig.addressLine1}
                  <br />
                  {siteConfig.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href={siteConfig.phoneHref}
                  className="hover:text-sky-300 font-semibold transition-colors"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href={siteConfig.emailHref}
                  className="hover:text-sky-300 transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/#contact"
              className="hover:text-white transition-colors"
            >
              Contact Support
            </Link>
            <Link
              href="/#services"
              className="hover:text-white transition-colors"
            >
              All Services
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
