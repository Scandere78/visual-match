"use client";

import { ctaFinal } from "@/data/cta";
import { T } from "@/components/lang/T";
import { useModals } from "@/components/modals/ModalProvider";
import { ArrowUpRight } from "@/components/icons";

export function CtaFinal() {
  const { openSolution, openPlans } = useModals();

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#2d1252_0%,#3a1568_30%,#4a1a7a_60%,#2d1252_100%)] p-[100px_80px] max-[1024px]:p-[80px_48px] max-[768px]:p-[60px_24px] max-[480px]:p-[50px_16px]">
      <div className="vm-orb vm-orb--pink-light" style={{ top: "-20%", right: "-8%" }} />
      <div className="vm-orb vm-orb--peach-light" style={{ bottom: "-30%", left: "-10%" }} />

      <div className="relative z-[2] mx-auto max-w-[760px] text-center">
        <p className="m-0 mb-[22px] text-[10px] font-medium uppercase tracking-[3px] text-white/40">
          <T fr={ctaFinal.label.fr} en={ctaFinal.label.en} />
        </p>
        <h2 className="m-0 mb-[22px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.1] text-white">
          <T fr={ctaFinal.title.fr} en={ctaFinal.title.en} />
        </h2>
        <p className="mx-auto mb-10 max-w-[600px] text-[15px] font-light leading-[1.8] text-white/60">
          <T fr={ctaFinal.text.fr} en={ctaFinal.text.en} />
        </p>

        <div className="flex flex-wrap justify-center gap-3.5 max-[768px]:flex-col max-[768px]:items-center">
          <button
            type="button"
            onClick={openSolution}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border-none bg-white px-7 py-[15px] text-[13px] font-semibold tracking-[0.3px] text-vm-violet-800 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(255,255,255,0.15)] max-[768px]:w-full max-[768px]:max-w-[320px] max-[768px]:justify-center"
          >
            <T fr={ctaFinal.cta1.fr} en={ctaFinal.cta1.en} />
            <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-vm-violet-800 text-white">
              <ArrowUpRight width={14} height={14} />
            </span>
          </button>

          <button
            type="button"
            onClick={openPlans}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/[0.18] bg-white/[0.08] px-7 py-[15px] text-[13px] font-semibold tracking-[0.3px] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-br hover:from-vm-gold-light hover:via-vm-gold hover:to-vm-gold-dark hover:shadow-[0_12px_32px_rgba(212,169,74,0.35)] max-[768px]:w-full max-[768px]:max-w-[320px] max-[768px]:justify-center"
          >
            <T fr={ctaFinal.cta2.fr} en={ctaFinal.cta2.en} />
            <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white/[0.16] text-white">
              <ArrowUpRight width={14} height={14} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
