"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { projets, projetsBadges } from "@/data/projets";
import { T } from "@/components/lang/T";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";

const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

export function Projets() {
  const total = projets.items.length;
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, offset: 0, translate: 0, moved: false });

  function goTo(idx: number, animate = true) {
    const track = trackRef.current;
    const clip = clipRef.current;
    if (!track || !clip) return;
    const next = ((idx % total) + total) % total;
    const card = track.children[next] as HTMLElement | undefined;
    if (!card) return;
    track.style.transition = animate
      ? "transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)"
      : "none";
    const maxTranslate = track.scrollWidth - clip.offsetWidth;
    let target = card.offsetLeft - clip.offsetWidth / 2 + card.offsetWidth / 2;
    target = Math.max(0, Math.min(target, Math.max(0, maxTranslate)));
    track.style.transform = `translateX(-${target}px)`;
    drag.current.translate = -target;
    setCurrent(next);
  }

  function getX(e: React.MouseEvent | React.TouchEvent) {
    return "touches" in e ? e.touches[0].clientX : e.clientX;
  }
  function dragStart(e: React.MouseEvent | React.TouchEvent) {
    const track = trackRef.current;
    if (!track) return;
    drag.current.down = true;
    drag.current.moved = false;
    drag.current.startX = getX(e);
    track.style.transition = "none";
  }
  function dragMove(e: React.MouseEvent | React.TouchEvent) {
    const track = trackRef.current;
    if (!track || !drag.current.down) return;
    drag.current.offset = getX(e) - drag.current.startX;
    if (Math.abs(drag.current.offset) > 5) drag.current.moved = true;
    track.style.transform = `translateX(${drag.current.translate + drag.current.offset}px)`;
  }
  function dragEnd() {
    const clip = clipRef.current;
    if (!clip || !drag.current.down) return;
    drag.current.down = false;
    const threshold = clip.offsetWidth * 0.15;
    if (drag.current.offset < -threshold && current < total - 1) goTo(current + 1);
    else if (drag.current.offset > threshold && current > 0) goTo(current - 1);
    else goTo(current);
    drag.current.offset = 0;
  }

  return (
    <section
      id="projets"
      className="vm-projets-section relative overflow-x-clip overflow-y-visible bg-vm-cream-3 p-[100px_0_80px] max-[1100px]:p-[80px_0_60px] max-[768px]:p-[60px_0_50px] max-[480px]:p-[50px_0_40px]"
    >
      <div className="vm-orb vm-orb--pink-light" style={{ top: "-15%", right: "-5%" }} />
      <div className="vm-orb vm-orb--peach-light" style={{ bottom: "-10%", left: "-8%" }} />

      {/* Header */}
      <div className="relative z-[1] p-[0_80px_60px] max-[1100px]:p-[0_48px_50px] max-[768px]:p-[0_24px_40px] max-[480px]:p-[0_20px_28px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 items-start gap-[60px] max-[768px]:grid-cols-1 max-[768px]:gap-4">
          <div>
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[3px] text-black/35">
              <T fr={projets.label.fr} en={projets.label.en} />
            </p>
            <h2 className="m-0 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.1] text-[#1a1a1a] max-[768px]:text-[28px] max-[480px]:text-[24px]">
              <T fr={projets.heading.fr} en={projets.heading.en} />
            </h2>
          </div>
          <div className="pt-10 max-[768px]:pt-0">
            <p className="m-0 text-[14px] font-light leading-[1.75] text-black/50 max-[480px]:text-[13px]">
              <T fr={projets.intro.fr} en={projets.intro.en} />
            </p>
          </div>
        </div>
      </div>

      {/* Strip de cards */}
      <div className="relative z-[1] mb-[50px] pl-20 max-[1100px]:pl-12 max-[768px]:mb-9 max-[768px]:pl-6 max-[480px]:mb-6 max-[480px]:pl-5">
        <div ref={clipRef} className="-my-4 overflow-hidden py-4">
          <div
            ref={trackRef}
            onMouseDown={dragStart}
            onMouseMove={dragMove}
            onMouseUp={dragEnd}
            onMouseLeave={dragEnd}
            onTouchStart={dragStart}
            onTouchMove={dragMove}
            onTouchEnd={dragEnd}
            onDragStart={(e) => e.preventDefault()}
            className="flex cursor-grab select-none gap-[18px] will-change-transform max-[480px]:gap-3"
          >
            {projets.items.map((p, i) => {
              const active = i === current;
              const badge = projetsBadges[p.type];
              return (
                <div
                  key={i}
                  onClick={() => !drag.current.moved && goTo(i)}
                  className={`group relative w-[380px] flex-shrink-0 cursor-pointer overflow-hidden rounded-[18px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] max-[1100px]:w-[340px] max-[768px]:w-[80vw] max-[768px]:max-w-[420px] max-[480px]:w-[85vw] max-[480px]:max-w-[400px] ${
                    active ? "scale-100 opacity-100" : "scale-90 opacity-45 hover:scale-95 hover:opacity-70"
                  }`}
                >
                  <div className="relative aspect-[2/3] w-full bg-[linear-gradient(135deg,#e8ddd6_0%,#d4c4b8_100%)]">
                    <Image
                      src={`/images/projets/${i + 1}.png`}
                      alt=""
                      fill
                      draggable={false}
                      sizes="380px"
                      className="select-none object-cover"
                    />
                  </div>
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/[0.92] px-3.5 py-[5px] text-[9px] font-medium uppercase tracking-[1px] text-[#1a1a1a] backdrop-blur-[8px] max-[480px]:px-3 max-[480px]:py-1 max-[480px]:text-[8px]">
                    <T fr={badge.fr} en={badge.en} />
                  </span>
                  <div
                    className={`absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.7)_0%,transparent_100%)] p-[60px_18px_18px] transition-opacity duration-[350ms] group-hover:opacity-100 ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <p className="m-0 mb-0.5 text-[14px] font-semibold leading-[1.3] text-white">
                      <T fr={p.title.fr} en={p.title.en} />
                    </p>
                    <p className="m-0 text-[11px] font-normal text-white/70">{p.client}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Details + nav */}
      <div className="relative z-[1] px-20 max-[1100px]:px-12 max-[768px]:px-6 max-[480px]:px-5">
        <div className="mx-auto flex max-w-[1200px] items-end justify-between gap-10 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-6">
          <div className="relative min-h-[140px] max-w-[560px] flex-1 max-[768px]:w-full max-[480px]:min-h-[160px]">
            {projets.items.map((p, i) => (
              <div
                key={i}
                className={`absolute left-0 top-0 w-full transition-[opacity,transform] duration-[400ms] ${
                  i === current
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.5px] text-[#c49a6c]">
                  {p.client}
                </p>
                <h3 className="m-0 mb-2.5 text-[22px] font-bold leading-[1.2] text-[#1a1a1a] max-[480px]:text-[19px]">
                  <T fr={p.title.fr} en={p.title.en} />
                </h3>
                <p className="m-0 mb-[18px] text-[13px] font-light leading-[1.7] text-black/50 max-[480px]:mb-3.5 max-[480px]:text-[12px]">
                  <T fr={p.description.fr} en={p.description.en} />
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-vm-peach to-vm-pink px-[22px] py-[11px] text-[12px] font-semibold tracking-[0.3px] text-white no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(232,121,160,0.4)] max-[480px]:px-5 max-[480px]:py-2.5 max-[480px]:text-[11px]"
                >
                  <T fr="Nous contacter" en="Contact us" />
                  <ArrowUpRight width={14} height={14} />
                </a>
              </div>
            ))}
          </div>

          {total > 1 && (
            <div className="flex flex-shrink-0 items-center gap-4 max-[768px]:self-start">
              <button
                type="button"
                aria-label="Projet précédent / Previous project"
                onClick={() => goTo(current - 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.12] bg-white text-black/50 shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-all duration-[250ms] hover:border-transparent hover:bg-gradient-to-br hover:from-vm-peach hover:to-vm-pink hover:text-white hover:shadow-[0_6px_20px_rgba(232,121,160,0.35)]"
              >
                <ArrowLeft width={16} height={16} />
              </button>
              <span className="min-w-[50px] text-center text-[12px] font-medium tracking-[2px] text-black/30">
                {pad(current + 1)} / {pad(total)}
              </span>
              <button
                type="button"
                aria-label="Projet suivant / Next project"
                onClick={() => goTo(current + 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.12] bg-white text-black/50 shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-all duration-[250ms] hover:border-transparent hover:bg-gradient-to-br hover:from-vm-peach hover:to-vm-pink hover:text-white hover:shadow-[0_6px_20px_rgba(232,121,160,0.35)]"
              >
                <ArrowRight width={16} height={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
