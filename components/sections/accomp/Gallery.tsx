"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "@/components/icons";

/**
 * Carrousel à focus : la card active est à pleine échelle/opacité, les autres
 * réduites. Flèches + glisser-déposer, snap sur la card la plus proche.
 */
export function Gallery({ images }: { images: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });

  function goTo(idx: number) {
    const track = trackRef.current;
    if (!track) return;
    const total = images.length;
    const next = ((idx % total) + total) % total;
    setCurrent(next);
    const card = track.children[next] as HTMLElement | undefined;
    if (!card) return;
    const target = card.offsetLeft - track.offsetWidth / 2 + card.offsetWidth / 2;
    track.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }

  function onDown(e: React.MouseEvent) {
    const track = trackRef.current;
    if (!track) return;
    drag.current = { down: true, startX: e.pageX, startScroll: track.scrollLeft, moved: false };
    track.style.cursor = "grabbing";
  }
  function onMove(e: React.MouseEvent) {
    const track = trackRef.current;
    if (!track || !drag.current.down) return;
    e.preventDefault();
    track.scrollLeft = drag.current.startScroll - (e.pageX - drag.current.startX) * 1.2;
  }
  function onUp() {
    const track = trackRef.current;
    if (!track || !drag.current.down) return;
    drag.current.down = false;
    track.style.cursor = "grab";
    let nearest = 0;
    let min = Infinity;
    Array.from(track.children).forEach((c, i) => {
      const el = c as HTMLElement;
      const dist = Math.abs(
        el.offsetLeft - track.scrollLeft - track.offsetWidth / 2 + el.offsetWidth / 2,
      );
      if (dist < min) {
        min = dist;
        nearest = i;
      }
    });
    goTo(nearest);
  }

  return (
    <div className="relative overflow-hidden">
      <div
        ref={trackRef}
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={onUp}
        onMouseLeave={onUp}
        className="flex cursor-grab gap-[14px] overflow-x-auto p-[16px_4px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <div
            key={i}
            onClick={() => goTo(i)}
            className={`relative h-[320px] w-[260px] flex-[0_0_auto] overflow-hidden rounded-[16px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] max-[1024px]:h-[280px] max-[1024px]:w-[220px] max-[768px]:h-[250px] max-[768px]:w-[200px] max-[480px]:h-[220px] max-[480px]:w-[180px] ${
              i === current
                ? "scale-100 opacity-100"
                : "scale-[0.88] opacity-45 hover:scale-[0.94] hover:opacity-[0.72]"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              draggable={false}
              sizes="260px"
              className="select-none object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-end">
        <div className="flex gap-1.5">
          <button
            type="button"
            aria-label="Précédent"
            onClick={() => goTo(current - 1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition-all duration-300 hover:border-transparent hover:bg-gradient-to-br hover:from-vm-peach hover:to-vm-pink hover:shadow-[0_6px_18px_rgba(232,121,160,0.35)]"
          >
            <ArrowLeft width={16} height={16} />
          </button>
          <button
            type="button"
            aria-label="Suivant"
            onClick={() => goTo(current + 1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition-all duration-300 hover:border-transparent hover:bg-gradient-to-br hover:from-vm-peach hover:to-vm-pink hover:shadow-[0_6px_18px_rgba(232,121,160,0.35)]"
          >
            <ArrowRight width={16} height={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
