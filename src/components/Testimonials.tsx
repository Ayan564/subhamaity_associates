"use client";

import React, { useRef, useState } from "react";
import { Star, ExternalLink, MessageSquare } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";

interface ClientReview {
  id: string;
  name: string;
  rating: 4 | 5;
  comment: string;
}

const REVIEWS: ClientReview[] = [
  {
    id: "soumen-das",
    name: "Soumen Das",
    rating: 5,
    comment:
      "I needed GST registration urgently before taking on a new supplier. They checked all my documents in one sitting at the Satmile office and kept updating me on WhatsApp until the certificate came through.",
  },
  {
    id: "rituparna-ghosh",
    name: "Rituparna Ghosh",
    rating: 5,
    comment:
      "Earlier I used to panic every month before the GSTR-3B deadline. Since handing over my monthly returns to Subha Maity & Associates, they remind me early for bills and send clear summaries after every filing.",
  },
  {
    id: "debabrata-jana",
    name: "Debabrata Jana",
    rating: 5,
    comment:
      "Their team prepared the CMA data and project report for our working capital application neatly. The branch manager had no back-and-forth queries on the projections, which saved us weeks.",
  },
  {
    id: "ananya-chatterjee",
    name: "Ananya Chatterjee",
    rating: 5,
    comment:
      "Very patient when explaining deductions and which tax regime fit my freelance income better. Everything was handled smoothly over phone and email without multiple visits.",
  },
  {
    id: "sandip-bera",
    name: "Sandip Bera",
    rating: 4,
    comment:
      "Good experience getting our FSSAI license and Udyam registration done together. Portal approval took a couple of extra days on the government side, but the team followed up regularly and kept us informed.",
  },
  {
    id: "moumita-mondal",
    name: "Moumita Mondal",
    rating: 5,
    comment:
      "Straightforward guidance and transparent fees. They completed my MSME certificate and helped organize our quarterly accounting records so I always know where things stand.",
  },
];

function ReviewCard({
  review,
  className = "",
}: {
  review: ClientReview;
  className?: string;
}) {
  return (
    <article
      className={`glass-panel-dark p-6 rounded-2xl flex flex-col justify-between gap-5 transition-all duration-300 hover:bg-white/[0.075] hover:border-white/20 ${className}`}
    >
      <div className="space-y-4">
        <div
          className="flex gap-0.5"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-4 h-4 ${
                star <= review.rating
                  ? "text-amber-400 fill-amber-400"
                  : "text-slate-600"
              }`}
            />
          ))}
        </div>

        <p className="text-slate-200/95 text-sm leading-relaxed">
          {review.comment}
        </p>
      </div>

      <p className="pt-4 border-t border-white/10 text-white font-bold text-sm">
        {review.name}
      </p>
    </article>
  );
}

export default function Testimonials() {
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const count = REVIEWS.length;
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${siteConfig.name}, I would like to share feedback or ask about your services.`,
  );

  if (count === 0) {
    return null;
  }

  const desktopCardClass =
    count === 2
      ? "md:w-[calc(50%-12px)] max-w-[440px]"
      : "md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-[390px]";

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const cardSpan = firstCard.offsetWidth + 16; // card width + gap-4
    if (cardSpan <= 0) return;
    const nextIdx = Math.round(track.scrollLeft / cardSpan);
    setActiveMobileIndex(Math.max(0, Math.min(count - 1, nextIdx)));
  };

  const scrollToMobileCard = (index: number) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const targetCard = track.children[index] as HTMLElement | undefined;
    if (!targetCard) return;
    targetCard.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveMobileIndex(index);
  };

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-glass-mesh-dark overflow-hidden relative"
    >
      {/* Subtle brand accent bar at top of section */}
      <div
        className="absolute top-0 inset-x-0 h-[1px] opacity-40"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #0E4D7B 30%, #F37021 55%, #4DB83C 70%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="text-center max-w-2xl mx-auto px-4 mb-12 space-y-4">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          Client Testimonials
        </span>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          What Our Clients Say
        </h2>

        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Feedback from business owners, contractors, and professionals we
          assist across Contai and Purba Medinipur.
        </p>
      </div>

      {count === 1 ? (
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <ReviewCard review={REVIEWS[0]} className="w-full p-7 sm:p-8" />
        </div>
      ) : (
        <>
          {/* Mobile swipe carousel with pagination dots */}
          <div className="md:hidden">
            <div
              ref={mobileTrackRef}
              onScroll={handleMobileScroll}
              className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {REVIEWS.map((review) => (
                <ReviewCard
                  key={`mob-${review.id}`}
                  review={review}
                  className="w-[86vw] max-w-[335px] shrink-0 snap-center"
                />
              ))}
            </div>

            <div
              className="flex items-center justify-center gap-1.5 mt-4 px-4"
              aria-label="Testimonial slides"
            >
              {REVIEWS.map((review, idx) => (
                <button
                  key={`dot-${review.id}`}
                  type="button"
                  onClick={() => scrollToMobileCard(idx)}
                  aria-label={`Show feedback from ${review.name}`}
                  aria-current={idx === activeMobileIndex ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeMobileIndex
                      ? "w-6 bg-sky-400"
                      : "w-1.5 bg-white/25 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop centered balanced grid */}
          <div className="hidden md:block max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-6 items-stretch">
              {REVIEWS.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  className={`w-full ${desktopCardClass}`}
                />
              ))}
            </div>
          </div>
        </>
      )}

      <div className="mt-10 px-4 flex flex-wrap items-center justify-center gap-3">
        <a
          href={siteConfig.mapsPlaceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
        >
          <span>View us on Google Maps</span>
          <ExternalLink className="w-4 h-4 text-sky-300" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-transparent hover:bg-white/5 border border-white/10 text-slate-300 hover:text-white text-sm font-semibold transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          <span>Talk to our team</span>
        </a>
      </div>
    </section>
  );
}
