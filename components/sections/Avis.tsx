"use client";

import { useState } from "react";
import { avis, type Review } from "@/data/avis";
import { T } from "@/components/lang/T";
import { StarFilled } from "@/components/icons";

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex flex-[0_0_calc((100%-3*14px)/4)] max-w-[calc((100%-3*14px)/4)] flex-col gap-3.5 rounded-[10px] bg-white p-[22px_22px_20px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow duration-[250ms] hover:shadow-[0_6px_18px_rgba(0,0,0,0.06)] max-[1024px]:flex-[0_0_calc((100%-2*12px)/3)] max-[1024px]:max-w-[calc((100%-2*12px)/3)] max-[768px]:flex-[0_0_calc((100%-10px)/2)] max-[768px]:max-w-[calc((100%-10px)/2)] max-[768px]:gap-2.5 max-[768px]:rounded-[14px] max-[768px]:p-[22px_18px_16px] max-[480px]:max-w-full max-[480px]:flex-[0_0_100%] max-[480px]:gap-2 max-[480px]:rounded-[10px] max-[480px]:p-3.5">
      <div className="flex items-center gap-[11px]">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f0ece6] text-[14px] font-semibold text-[#6e5530] max-[768px]:h-8 max-[768px]:w-8 max-[480px]:h-[30px] max-[480px]:w-[30px]">
          {review.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-px">
          <span className="text-[13px] font-semibold leading-[1.25] text-[#1a1a1a] max-[768px]:text-[12px] max-[480px]:text-[11px]">
            {review.name}
          </span>
          <span className="text-[11px] font-normal leading-[1.35] text-black/50 max-[768px]:text-[9.5px]">
            {review.role}
          </span>
        </div>
      </div>

      {review.stars > 0 && (
        <div className="flex gap-0.5 text-vm-gold">
          {Array.from({ length: review.stars }).map((_, i) => (
            <StarFilled key={i} className="h-3 w-3" />
          ))}
        </div>
      )}

      <p className="m-0 text-[13px] font-normal leading-[1.6] text-black/[0.72] max-[768px]:text-[12px] max-[480px]:text-[10px] max-[480px]:leading-[1.5]">
        {review.text}
      </p>

      {review.mission && (
        <p className="m-0 text-[11px] font-normal leading-[1.55] text-black/50 max-[768px]:pt-2.5 max-[768px]:text-[10px]">
          {review.mission}
        </p>
      )}
    </div>
  );
}

export function Avis() {
  const [tab, setTab] = useState<"freelance" | "entreprise">("freelance");
  const reviews = tab === "freelance" ? avis.freelance : avis.entreprise;

  const tabBase =
    "inline-flex items-center justify-center whitespace-nowrap border border-black/[0.08] bg-white px-7 py-3 text-[12px] font-semibold tracking-[0.3px] text-black/50 cursor-pointer transition-all duration-300 max-[768px]:rounded-full max-[768px]:border-r";

  return (
    <section
      id="avis"
      className="vm-avis relative overflow-x-clip overflow-y-visible bg-vm-cream-2 p-[100px_0_80px] max-[768px]:p-[70px_0_60px] max-[480px]:p-[50px_0_40px]"
    >
      <div className="vm-orb vm-orb--peach-light" style={{ top: "-10%", right: "-5%" }} />
      <div className="vm-orb vm-orb--pink-light" style={{ bottom: "-15%", left: "-10%" }} />

      <div className="relative z-[1] mb-[50px] px-10 text-center max-[768px]:mb-9">
        <p className="mb-2.5 text-[11px] font-normal uppercase tracking-[3px] text-black/40">
          <T fr={avis.label.fr} en={avis.label.en} />
        </p>
        <h2 className="m-0 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.1] text-[#111]">
          <T
            fr={<>{avis.titleParts.fr[0]}<em className="italic text-vm-violet-400">{avis.titleParts.fr[1]}</em></>}
            en={<>{avis.titleParts.en[0]}<em className="italic text-vm-violet-400">{avis.titleParts.en[1]}</em></>}
          />
        </h2>
      </div>

      {/* Tabs */}
      <div className="relative z-[1] mx-auto mb-[50px] flex max-w-[700px] flex-wrap justify-center px-10 max-[768px]:mb-9 max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-2 max-[768px]:px-6">
        <button
          type="button"
          onClick={() => setTab("freelance")}
          className={`${tabBase} rounded-l-[50px] border-r-0 max-[768px]:rounded-[50px] ${
            tab === "freelance"
              ? "border-transparent bg-gradient-to-br from-vm-gold-light via-vm-gold to-vm-gold-dark text-white shadow-[0_6px_18px_rgba(212,169,74,0.25)]"
              : "hover:bg-[#faf7f0] hover:text-black/80"
          }`}
        >
          <T fr={avis.tabs.freelance.fr} en={avis.tabs.freelance.en} />
        </button>
        <button
          type="button"
          onClick={() => setTab("entreprise")}
          className={`${tabBase} rounded-r-[50px] border-r max-[768px]:rounded-[50px] ${
            tab === "entreprise"
              ? "border-transparent bg-gradient-to-br from-vm-gold-light via-vm-gold to-vm-gold-dark text-white shadow-[0_6px_18px_rgba(212,169,74,0.25)]"
              : "hover:bg-[#faf7f0] hover:text-black/80"
          }`}
        >
          <T fr={avis.tabs.entreprise.fr} en={avis.tabs.entreprise.en} />
        </button>
      </div>

      {/* Grille */}
      <div
        key={tab}
        className="vm-panel-in relative z-[1] mx-auto flex max-w-[1200px] flex-wrap justify-center gap-3.5 px-10 max-[1024px]:gap-3 max-[768px]:gap-2.5 max-[768px]:px-5 max-[480px]:gap-2 max-[480px]:px-4"
      >
        {reviews.map((r, i) => (
          <ReviewCard key={i} review={r} />
        ))}
      </div>
    </section>
  );
}
