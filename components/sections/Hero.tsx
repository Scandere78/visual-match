"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { hero } from "@/data/hero";
import { T } from "@/components/lang/T";
import { useModals } from "@/components/modals/ModalProvider";
import { ArrowUpRight, ArrowRight, InstagramIcon, LinkedInIcon, TikTokIcon } from "@/components/icons";

const socialIcons = {
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  tiktok: TikTokIcon,
};

export function Hero() {
  const { openSolution, openPlans } = useModals();
  const socialsRef = useRef<HTMLDivElement>(null);

  // Bascule les icônes sociales en variante claire au-dessus des sections claires.
  useEffect(() => {
    const socials = socialsRef.current;
    if (!socials) return;
    const lightSelectors = [".vm-equipe", ".vm-projets-section", ".vm-faq", ".vm-avis"];

    function update() {
      if (!socials) return;
      const rect = socials.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;
      const onLight = lightSelectors.some((sel) => {
        const el = document.querySelector(sel);
        if (!el) return false;
        const sr = el.getBoundingClientRect();
        return midY >= sr.top && midY <= sr.bottom;
      });
      socials.classList.toggle("vm-socials--on-light", onLight);
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <section className="relative flex min-h-screen w-full items-start overflow-x-clip overflow-y-visible pb-[160px] pt-[110px] max-[768px]:min-h-svh max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:justify-start max-[768px]:pb-6 max-[768px]:pt-[90px] max-[480px]:pt-[70px]">
      {/* Background : image + dégradé violet (overlay 65%) + orbes */}
      <div className="absolute inset-0 z-[1]">
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="z-0 object-cover object-center"
        />
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,#000_0%,#0d0318_25%,#1a0a2e_50%,#2d1252_80%,#3a1568_100%)] opacity-[0.65]" />
        <div className="vm-orb vm-orb--pink" style={{ top: "-10%", right: "-5%" }} />
        <div className="vm-orb vm-orb--peach" style={{ top: "30%", left: "-8%" }} />
      </div>

      {/* Contenu */}
      <div className="relative z-[2] mx-auto w-full max-w-[1400px] px-[100px] max-[1280px]:px-20 max-[1024px]:px-[60px] max-[768px]:flex max-[768px]:flex-1 max-[768px]:items-start max-[768px]:px-6 max-[480px]:px-4">
        <div className="mx-auto max-w-[900px] max-[1024px]:max-w-[700px] max-[768px]:max-w-full">
          {/* Logotype Visual Match (au-dessus du titre) */}
          <Image
            src="/image.png"
            alt="Visual Match"
            width={430}
            height={45}
            priority
            className="mb-[18px] h-auto w-full max-w-[300px] max-[768px]:mb-3.5 max-[768px]:max-w-[240px] max-[480px]:mb-3 max-[480px]:max-w-[190px]"
          />
          <h1 className="m-0 mb-[14px] max-w-[900px] text-[clamp(36px,4vw,56px)] font-bold leading-[1.1] tracking-[-1px] text-white max-[768px]:text-[clamp(26px,5.5vw,36px)] max-[480px]:max-w-full max-[480px]:text-[clamp(22px,6.5vw,30px)] max-[480px]:tracking-[-0.5px]">
            <T fr={hero.title.fr} en={hero.title.en} />
          </h1>

          <p className="m-0 mb-6 max-w-[850px] text-[clamp(11px,1.1vw,13px)] font-light leading-[1.7] text-white/50 max-[768px]:text-[11px] max-[480px]:mb-[18px] max-[480px]:max-w-full max-[480px]:text-[10px]">
            <T fr={hero.subtitle.fr} en={hero.subtitle.en} />
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 max-[480px]:flex-col max-[480px]:gap-2.5">
            <button
              type="button"
              onClick={openSolution}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-none bg-white px-6 py-3 text-[12px] font-semibold tracking-[0.3px] text-[#111] transition-all duration-[400ms] hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-vm-peach hover:to-vm-pink hover:text-white hover:shadow-[0_8px_30px_rgba(232,121,160,0.45)] max-[480px]:w-full max-[480px]:justify-center"
            >
              <T fr={hero.cta1.fr} en={hero.cta1.en} />
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#111] text-white transition-all duration-300 group-hover:bg-white/25">
                <ArrowUpRight width={14} height={14} />
              </span>
            </button>

            <button
              type="button"
              onClick={openPlans}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-[12px] font-semibold tracking-[0.3px] text-white transition-all duration-[400ms] hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-br hover:from-vm-peach hover:to-vm-pink hover:text-white hover:shadow-[0_8px_30px_rgba(232,121,160,0.45)] max-[480px]:w-full max-[480px]:justify-center"
            >
              <T fr={hero.cta2.fr} en={hero.cta2.en} />
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#111]">
                <ArrowUpRight width={14} height={14} />
              </span>
            </button>
          </div>

          {/* Rangée Valeurs */}
          <div className="mt-[38px] max-w-[720px] max-[480px]:mt-7">
            <p className="m-0 mb-4 text-[10px] font-medium uppercase tracking-[3px] text-white/45">
              <T fr={hero.valeursLabel.fr} en={hero.valeursLabel.en} />
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {hero.valeurPills.map((v, i) => (
                <a
                  key={i}
                  href={hero.valeursUrl}
                  className="inline-block whitespace-nowrap rounded-full border border-white/[0.18] bg-white/[0.03] px-[14px] py-[7px] text-[11px] font-medium leading-none tracking-[0.4px] text-white/75 no-underline transition-all duration-300 hover:-translate-y-px hover:border-vm-pink/50 hover:bg-gradient-to-br hover:from-vm-peach/25 hover:to-vm-pink/25 hover:text-white max-[480px]:px-[11px] max-[480px]:py-1.5 max-[480px]:text-[10px] max-[480px]:tracking-[0.3px]"
                >
                  <T fr={v.fr} en={v.en} />
                </a>
              ))}
              <a
                href={hero.valeursUrl}
                className="group inline-flex items-center gap-1.5 py-[7px] pl-2.5 pr-1 text-[11px] font-semibold uppercase tracking-[0.4px] text-white/85 no-underline transition-colors duration-[250ms] hover:text-vm-pink max-[480px]:text-[10px]"
              >
                <T fr="Découvrir" en="Discover" />
                <ArrowRight width={12} height={12} className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Icônes sociales fixes */}
      <div
        ref={socialsRef}
        className="vm-socials fixed right-10 top-1/2 z-[100] flex -translate-y-1/2 flex-col gap-3 transition-opacity duration-300 max-[1280px]:right-[30px] max-[1024px]:right-5 max-[768px]:right-4 max-[768px]:top-[110px] max-[768px]:translate-y-0 max-[768px]:gap-2.5 max-[480px]:hidden"
      >
        {hero.socials.map((s) => {
          const Icon = socialIcons[s.platform];
          return (
            <a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener"
              aria-label={s.platform}
              className="vm-social-link flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/30 text-white no-underline transition-all duration-300 hover:scale-110 hover:border-transparent hover:bg-gradient-to-br hover:from-vm-peach hover:to-vm-pink hover:shadow-[0_6px_20px_rgba(232,121,160,0.4)] max-[1280px]:h-[42px] max-[1280px]:w-[42px] max-[1024px]:h-10 max-[1024px]:w-10 max-[768px]:h-9 max-[768px]:w-9"
            >
              <Icon className="h-5 w-5 max-[1024px]:h-[18px] max-[1024px]:w-[18px] max-[768px]:h-4 max-[768px]:w-4" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
