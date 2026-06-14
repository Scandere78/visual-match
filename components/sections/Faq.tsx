"use client";

import { useState } from "react";
import { faq } from "@/data/faq";
import { T } from "@/components/lang/T";
import { Plus } from "@/components/icons";

export function Faq() {
  const [cat, setCat] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  function selectCat(i: number) {
    setCat(i);
    setOpen(null); // referme les questions au changement de catégorie
  }

  const items = faq.categories[cat].items;

  return (
    <section
      id="faq"
      className="vm-faq relative overflow-x-clip overflow-y-visible bg-[linear-gradient(180deg,#2d1252_0%,#3a1568_30%,#4a1a7a_60%,#2d1252_100%)] p-[50px_0_120px] max-[768px]:p-[40px_0_80px] max-[480px]:p-[30px_0_60px]"
    >
      <div className="vm-orb vm-orb--peach" style={{ top: "5%", right: "-10%" }} />
      <div className="vm-orb vm-orb--pink" style={{ bottom: "10%", left: "-8%" }} />

      <div className="mb-[50px] px-10 text-center">
        <p className="mb-2.5 text-[11px] font-normal uppercase tracking-[3px] text-white/40">
          <T fr={faq.label.fr} en={faq.label.en} />
        </p>
        <h2 className="m-0 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.1] text-white">
          <T fr={faq.title.fr} en={faq.title.en} />
        </h2>
      </div>

      {/* Tabs catégories */}
      <div className="mx-auto mb-10 flex max-w-[900px] flex-wrap justify-center px-10 max-[768px]:mb-8 max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-2 max-[768px]:px-6">
        {faq.categories.map((c, i) => {
          const active = i === cat;
          const first = i === 0;
          const last = i === faq.categories.length - 1;
          return (
            <button
              key={i}
              type="button"
              onClick={() => selectCat(i)}
              className={`inline-flex cursor-pointer items-center justify-center whitespace-nowrap border border-white/[0.14] px-6 py-3 text-[12px] font-semibold tracking-[0.3px] transition-all duration-300 max-[768px]:rounded-[50px] max-[768px]:border-r ${
                first ? "rounded-l-[50px]" : ""
              } ${last ? "rounded-r-[50px] border-r" : "border-r-0"} ${
                active
                  ? "border-transparent bg-gradient-to-br from-vm-gold-light via-vm-gold to-vm-gold-dark text-white"
                  : "bg-white/[0.04] text-white/55 hover:bg-white/[0.07] hover:text-white/90"
              }`}
            >
              <T fr={c.title.fr} en={c.title.en} />
            </button>
          );
        })}
      </div>

      {/* Liste */}
      <div key={cat} className="vm-panel-in mx-auto max-w-[800px] px-10 max-[768px]:px-6 max-[480px]:px-4">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={i}
              className="border-b border-white/15 first:border-t first:border-white/15"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between border-none bg-transparent py-[22px] text-left text-[14px] font-medium leading-[1.4] text-white transition-colors duration-300 hover:text-white/70 max-[768px]:py-[18px] max-[768px]:text-[13px] max-[480px]:py-4 max-[480px]:text-[12px]"
              >
                <span>
                  <T fr={item.question.fr} en={item.question.en} />
                </span>
                <span
                  className={`ml-5 flex h-7 w-7 flex-shrink-0 items-center justify-center text-vm-pink transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <Plus width={16} height={16} />
                </span>
              </button>
              <div
                className="overflow-hidden transition-[max-height] duration-[400ms] ease-in-out"
                style={{ maxHeight: isOpen ? 300 : 0 }}
              >
                <p className="m-0 pb-[22px] text-[13px] font-light leading-[1.7] text-white/50 max-[480px]:text-[12px]">
                  <T fr={item.answer.fr} en={item.answer.en} />
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
