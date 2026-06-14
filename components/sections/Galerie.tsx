"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { galerie } from "@/data/galerie";
import { T } from "@/components/lang/T";

const RANGE = 40;

export function Galerie() {
  const gridRef = useRef<HTMLDivElement>(null);

  // Parallaxe : colonnes décalées en sens alterné selon le scroll.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cols = Array.from(grid.children) as HTMLElement[];

    function onScroll() {
      if (!grid) return;
      const rect = grid.getBoundingClientRect();
      const winH = window.innerHeight;
      if (rect.bottom < 0 || rect.top > winH) return;
      const progress = (winH - rect.top) / (winH + rect.height);
      const offset = (progress - 0.5) * 2 * RANGE;
      cols.forEach((col, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        col.style.transform = `translateY(${offset * dir}px)`;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Liste affichée : on cycle les visuels réels pour remplir la grille.
  const display = Array.from(
    { length: galerie.count },
    (_, i) => galerie.images[i % galerie.images.length],
  );

  // Répartit les items en 4 colonnes (index % 4).
  const columns: number[][] = [[], [], [], []];
  for (let i = 0; i < display.length; i++) columns[i % 4].push(i);

  return (
    <section
      id="galerie"
      className="relative overflow-x-clip overflow-y-visible bg-vm-cream-2 pb-0 pt-[50px]"
    >
      <div className="vm-orb vm-orb--peach-light" style={{ top: "-10%", right: "-5%" }} />
      <div className="vm-orb vm-orb--pink-light" style={{ bottom: "-15%", left: "-10%" }} />

      <div className="relative z-[1] mb-[50px] px-10 text-center max-[768px]:mb-9">
        <p className="mb-2.5 text-[11px] font-normal uppercase tracking-[3px] text-black/40">
          <T fr={galerie.label.fr} en={galerie.label.en} />
        </p>
        <h2 className="m-0 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.1] text-[#111]">
          <T fr={galerie.title.fr} en={galerie.title.en} />
        </h2>
      </div>

      <div
        ref={gridRef}
        className="relative z-[1] mx-auto flex h-[600px] max-w-[1200px] gap-2.5 overflow-hidden px-10 max-[768px]:h-[450px] max-[768px]:gap-2 max-[768px]:px-5 max-[480px]:h-auto max-[480px]:flex-wrap max-[480px]:px-4 max-[480px]:gap-1.5"
      >
        {columns.map((col, ci) => (
          <div
            key={ci}
            className={`flex flex-1 flex-col gap-2.5 transition-transform duration-300 ease-out will-change-transform max-[768px]:gap-2 max-[480px]:flex-[0_0_calc(50%-3px)] max-[480px]:gap-1.5 ${
              ci % 2 === 0
                ? "pt-10 max-[768px]:pt-6 max-[480px]:pt-4"
                : "pt-0"
            }`}
          >
            {col.map((i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden rounded-[10px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all duration-[400ms] hover:-translate-y-[3px] hover:shadow-[0_12px_32px_rgba(0,0,0,0.14),0_0_0_1px_rgba(232,121,160,0.1)] max-[480px]:rounded-lg"
              >
                <Image
                  src={display[i]}
                  alt=""
                  fill
                  sizes="(max-width: 480px) 50vw, 300px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
