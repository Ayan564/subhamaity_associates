import React from "react";
import Link from "next/link";
import {
  Building2,
  Award,
  Check,
  ArrowUpRight,
  Calculator,
} from "lucide-react";

export default function Services() {
  const serviceCategories = [
    {
      category: "Taxation & Financial Filings",
      description:
        "Timely, accurate, and penalty-free filing for individuals, firms, and corporations.",
      icon: <Calculator className="w-5 h-5 text-[#0E4D7B] dark:text-sky-300" />,
      items: [
        {
          title: "Income Tax Return (ITR)",
          desc: "E-filing for salaried persons, freelancers, self-employed, and corporate entities with optimized tax planning.",
          slug: "income-tax-return",
        },
        {
          title: "GST Return Filing",
          desc: "Monthly and quarterly GSTR-1, GSTR-3B, and annual GSTR-9 filings with thorough reconciliation.",
          slug: "gst-return-filing",
        },
        {
          title: "TDS & TCS Returns",
          desc: "Quarterly TDS/TCS statement preparation, challan validation, and Form 16/16A generation.",
          slug: "tds-tcs-returns",
        },
        {
          title: "ROC Compliance & Filing",
          desc: "Annual ROC filings, director KYC, minutes keeping, and statutory compliance for Private Limited firms.",
          slug: "roc-compliance",
        },
        {
          title: "Payroll Management",
          desc: "End-to-end salary processing, PF/ESIC compliance, pay-slip generation, and tax deductibility handling.",
          slug: "payroll-management",
        },
      ],
    },
    {
      category: "Business Setup & Registrations",
      description:
        "Turnkey business incorporation and government registration services to launch your venture legally.",
      icon: <Building2 className="w-5 h-5 text-[#0E4D7B] dark:text-sky-300" />,
      items: [
        {
          title: "GST Registration",
          desc: "Fast-track online GST state registration, amendment, and cancellation handling for all business types.",
          slug: "gst-registration",
        },
        {
          title: "Company Registration",
          desc: "Pvt Ltd, LLP, One Person Company (OPC), and Partnership firm incorporation with PAN/TAN setup.",
          slug: "company-registration",
        },
        {
          title: "MSME / Udyam Registration",
          desc: "Unlock government subsidies, priority loans, and tender benefits with official MSME certificates.",
          slug: "msme-registration",
        },
        {
          title: "Startup India Registration",
          desc: "DPIIT recognition to access tax exemptions, grant eligibility, and investor advantages.",
          slug: "startup-india",
        },
        {
          title: "Trademark & Intellectual Property",
          desc: "Protect your brand name, logo, and identity with expert trademark search, filing, and objection handling.",
          slug: "trademark-registration",
        },
      ],
    },
    {
      category: "Certifications & Business Reports",
      description:
        "Official licenses, quality standard certifications, and bank project documentation.",
      icon: <Award className="w-5 h-5 text-[#0E4D7B] dark:text-sky-300" />,
      items: [
        {
          title: "FSSAI Food License",
          desc: "Basic, State, and Central FSSAI registrations for food businesses, restaurants, and cloud kitchens.",
          slug: "fssai-license",
        },
        {
          title: "Project Report for Bank Loans",
          desc: "CMA Data and detailed project viability reports structured for bank loan submissions.",
          slug: "project-report",
        },
        {
          title: "IEC (Import Export Code)",
          desc: "Lifetime DGFT Import Export Code registration for expanding your products globally.",
          slug: "iec-code",
        },
        {
          title: "ISO Certification",
          desc: "ISO 9001, 27001, and quality management system certifications to strengthen business credibility.",
          slug: "iso-certification",
        },
        {
          title: "PWD Contractor Registration",
          desc: "Enlistment and document verification services for government civil and PWD tender bidding.",
          slug: "pwd-registration",
        },
      ],
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0E4D7B] dark:text-sky-300 bg-white/75 dark:bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#0E4D7B]/15 dark:border-white/12 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400" />
            End-to-End Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
            Comprehensive Tax &amp; Financial Services
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            Structured statutory filings, business registrations, and ongoing
            advisory so you can focus on operating your business.
          </p>
        </div>

        <div className="space-y-14 sm:space-y-16">
          {serviceCategories.map((cat) => (
            <div key={cat.category} className="space-y-6">
              <div className="flex items-start sm:items-center gap-3.5 border-b border-slate-200/80 dark:border-white/10 pb-4">
                <div className="p-2.5 bg-white/80 dark:bg-white/[0.08] backdrop-blur-md rounded-xl border border-white dark:border-white/12 shadow-xs shrink-0">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B2545] dark:text-white">
                    {cat.category}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {cat.items.map((item) => (
                  <Link
                    href={`/services/${item.slug}`}
                    key={item.slug}
                    className="glass-panel rounded-2xl p-6 hover:bg-white/85 dark:hover:bg-[#102642]/80 hover:border-[#0E4D7B]/25 dark:hover:border-sky-400/35 hover:-translate-y-0.5 transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-base sm:text-lg font-bold text-[#0B2545] dark:text-white group-hover:text-[#0E4D7B] dark:group-hover:text-sky-300 transition-colors">
                          {item.title}
                        </h4>
                        <div className="p-1.5 rounded-lg bg-[#0B2545]/5 dark:bg-white/[0.08] group-hover:bg-[#0B2545] dark:group-hover:bg-sky-500 group-hover:text-white dark:group-hover:text-[#061325] text-slate-500 dark:text-slate-300 transition-colors shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-slate-200/60 dark:border-white/10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-emerald-400">
                        <Check className="w-3.5 h-3.5" /> Guided Filing
                      </span>
                      <span className="text-xs font-bold text-[#0E4D7B] dark:text-sky-300 group-hover:translate-x-0.5 transition-transform">
                        View Details &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
