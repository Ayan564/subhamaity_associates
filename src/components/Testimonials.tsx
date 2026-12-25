import React from "react";
import { Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul S.",
      biz: "Retail Store Owner",
      text: "Got my GST registration completed smoothly within days. Transparent and reliable support.",
    },
    {
      name: "Priya M.",
      biz: "Freelance Designer",
      text: "They handled my ITR-4 filing accurately and guided me through every deduction clearly.",
    },
    {
      name: "Amit T.",
      biz: "Tech Startup",
      text: "Subha Maity & Associates managed our Pvt Ltd incorporation cleanly from start to finish.",
    },
    {
      name: "Vikram R.",
      biz: "Restaurant Owner",
      text: "Completed my FSSAI State license and MSME certificate without running between offices.",
    },
  ];

  const renderCards = (prefix: string) =>
    reviews.map((review, idx) => (
      <div
        key={`${prefix}-${idx}`}
        className="w-[300px] sm:w-[340px] shrink-0 mr-6 glass-panel-dark p-6 rounded-2xl flex flex-col justify-between gap-4"
      >
        <div className="space-y-4">
          <div className="flex gap-1 text-amber-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <p className="text-slate-200/90 text-sm leading-relaxed">
            &ldquo;{review.text}&rdquo;
          </p>
        </div>
        <div className="pt-3 border-t border-white/10">
          <h3 className="text-white font-bold text-sm">{review.name}</h3>
          <p className="text-xs text-slate-400">{review.biz}</p>
        </div>
      </div>
    ));

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-glass-mesh-dark overflow-hidden relative"
    >
      <div className="text-center max-w-2xl mx-auto px-4 mb-12">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 mb-4">
          Client Feedback
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Trusted by 500+ Businesses
        </h2>
        <p className="text-slate-400 mt-3 text-sm sm:text-base">
          Real feedback from business owners, founders, and professionals we
          serve.
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-linear-to-r from-[#061325] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-linear-to-l from-[#061325] to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-[marquee_32s_linear_infinite] hover:[animation-play-state:paused]">
          <div className="flex">{renderCards("a")}</div>
          <div className="flex" aria-hidden="true">
            {renderCards("b")}
          </div>
        </div>
      </div>
    </section>
  );
}
