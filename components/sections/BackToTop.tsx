"use client";

import { ArrowUp } from "@/components/icons";

export function BackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white/70 transition-all duration-300 hover:-translate-y-[3px] hover:border-transparent hover:bg-gradient-to-br hover:from-vm-peach hover:to-vm-pink hover:text-white hover:shadow-[0_8px_24px_rgba(232,121,160,0.35)]"
    >
      <ArrowUp width={16} height={16} />
    </button>
  );
}
