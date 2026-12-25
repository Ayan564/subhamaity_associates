import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicesData } from "@/data/services";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  FileText,
  HelpCircle,
  MessageSquare,
  Layers,
  Phone,
  Mail,
  ShieldCheck,
} from "lucide-react";
import Footer from "@/components/Footer";
import BrandLogo from "@/components/BrandLogo";

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.id === resolvedParams.id);

  if (!service) {
    notFound();
  }

  const whatsappUrl = getWhatsAppUrl(
    `Hello ${siteConfig.name}, I need assistance with ${service.title}.`,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="pt-28 sm:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-slate-100 hover:text-[#0E4D7B] dark:hover:text-sky-300 transition-colors mb-7 bg-white/75 dark:bg-white/[0.06] backdrop-blur-md px-4 py-2 rounded-xl border border-white dark:border-white/12 shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" /> Back to all services
            </Link>

            <span className="text-xs font-bold uppercase tracking-widest text-[#0E4D7B] dark:text-sky-300 bg-white/75 dark:bg-sky-400/10 px-3.5 py-1.5 rounded-full border border-[#0E4D7B]/15 dark:border-sky-400/20 mb-4">
              {service.category}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
              {service.title}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <section className="glass-panel p-6 sm:p-8 rounded-3xl">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] dark:text-white mb-3">
                  Overview
                </h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
                  {service.fullDescription}
                </p>
              </section>

              {service.serviceTypes && service.serviceTypes.length > 0 && (
                <section>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 bg-white/80 dark:bg-white/[0.08] text-[#0E4D7B] dark:text-sky-300 rounded-xl border border-white dark:border-white/12 shadow-xs">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] dark:text-white">
                      Types &amp; Categories
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.serviceTypes.map((type, idx) => (
                      <div
                        key={idx}
                        className="glass-panel p-6 rounded-2xl hover:border-[#0E4D7B]/25 dark:hover:border-sky-400/30 transition-colors"
                      >
                        <h3 className="text-base sm:text-lg font-bold text-[#0B2545] dark:text-white mb-2">
                          {type.name}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {type.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 bg-white/80 dark:bg-white/[0.08] text-[#0E4D7B] dark:text-sky-300 rounded-xl border border-white dark:border-white/12 shadow-xs">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] dark:text-white">
                    Required Documents
                  </h2>
                </div>
                <div className="glass-panel p-6 sm:p-8 rounded-3xl">
                  <ul className="space-y-3.5">
                    {service.documents.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-teal-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-slate-700 dark:text-slate-200 text-sm sm:text-base">
                          {doc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 bg-white/80 dark:bg-white/[0.08] text-amber-700 dark:text-amber-400 rounded-xl border border-white dark:border-white/12 shadow-xs">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] dark:text-white">
                    Common Mistakes to Avoid
                  </h2>
                </div>
                <div className="glass-panel p-6 sm:p-8 rounded-3xl border-amber-200/60 dark:border-amber-400/20">
                  <ul className="space-y-3.5">
                    {service.mistakes.map((mistake, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-amber-600 dark:bg-amber-400 shrink-0 mt-2" />
                        <span className="text-slate-700 dark:text-slate-200 text-sm sm:text-base">
                          {mistake}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 bg-white/80 dark:bg-white/[0.08] text-[#0E4D7B] dark:text-sky-300 rounded-xl border border-white dark:border-white/12 shadow-xs">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] dark:text-white">
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="space-y-4">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="glass-panel p-6 rounded-2xl">
                      <h3 className="text-base sm:text-lg font-bold text-[#0B2545] dark:text-white mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sticky Glass Sidebar */}
            <aside className="lg:col-span-1">
              <div className="lg:sticky lg:top-24 bg-[#0B2545]/95 dark:bg-[#0D213A]/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-white/10 space-y-5">
                <div className="pb-4 border-b border-white/10">
                  <BrandLogo variant="dark" size="compact" />
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
                    Dedicated Assistance
                  </span>
                  <h3 className="text-xl font-bold mt-1">
                    Need help with {service.title}?
                  </h3>
                  <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                    Reach our Contai office directly for checklist verification
                    and guided filing.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-5 py-3.5 rounded-xl transition-all shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <a
                    href={siteConfig.phoneHref}
                    className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold px-5 py-3.5 rounded-xl transition-all"
                  >
                    <Phone className="w-4 h-4 text-sky-300" />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-slate-300">
                  <a
                    href={siteConfig.emailHref}
                    className="flex items-center gap-2 hover:text-white break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    {siteConfig.email}
                  </a>
                  <p className="flex items-center gap-2 select-all">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    GSTIN: {siteConfig.gstin}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
