"use client";

import { useRef, useState } from "react";
import { accompagnement } from "@/data/accompagnement";
import { T } from "@/components/lang/T";
import { Gallery } from "./Gallery";

type PanelData = typeof accompagnement.marque;

function MissionTags({ list }: { list: string }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {list.split(",").map((tag, i) => (
        <span
          key={i}
          className="inline-block rounded-full border border-white/[0.12] bg-white/[0.04] px-5 py-[9px] text-[12px] font-normal tracking-[0.2px] text-white/70 transition-all duration-[250ms] hover:border-vm-peach/50 hover:bg-vm-peach/10 hover:text-white"
        >
          {tag.trim()}
        </span>
      ))}
    </div>
  );
}

function Panel({ data, four }: { data: PanelData; four?: boolean }) {
  return (
    <div className="vm-panel-in">
      {/* Showcase : texte sticky + galerie */}
      <div className="p-[40px_80px_30px] max-[1024px]:p-[40px_48px_24px] max-[768px]:p-[30px_24px_50px] max-[480px]:p-[24px_16px_20px]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-[0.8fr_1.2fr] items-start gap-10 max-[1024px]:grid-cols-2 max-[1024px]:gap-[30px] max-[768px]:grid-cols-1 max-[768px]:gap-6">
          <div className="sticky top-[120px] max-[768px]:static">
            <p className="m-0 mb-5 text-[10px] font-medium uppercase tracking-[3px] text-white/40">
              <T fr={data.label.fr} en={data.label.en} />
            </p>
            <h2 className="m-0 mb-4 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.15] text-white">
              <T fr={data.title.fr} en={data.title.en} />
            </h2>
            <p className="m-0 mb-7 text-[14px] font-light leading-[1.75] text-white/55">
              <T fr={data.intro.fr} en={data.intro.en} />
            </p>
          </div>
          <Gallery images={data.images} />
        </div>
      </div>

      {/* Features */}
      <div className="-mt-5 p-[16px_80px_24px] max-[1024px]:px-12 max-[1024px]:pb-[50px] max-[768px]:px-6 max-[480px]:px-4">
        <div className="mx-auto max-w-[1200px]">
          <p className="m-0 mb-7 text-[10px] font-medium uppercase tracking-[3px] text-white/35">
            <T fr={data.featuresLabel.fr} en={data.featuresLabel.en} />
          </p>
          <div
            className={
              four
                ? "mx-auto grid max-w-[900px] grid-cols-2 gap-4 max-[768px]:grid-cols-1"
                : "grid grid-cols-3 gap-4 max-[768px]:grid-cols-1 max-[768px]:gap-3"
            }
          >
            {data.features.map((f, i) => (
              <div
                key={i}
                className="rounded-[16px] border border-white/[0.08] bg-white/[0.04] p-[32px_28px] transition-all duration-300 hover:-translate-y-[3px] hover:border-white/[0.14] hover:bg-white/[0.07]"
              >
                <h3 className="m-0 mb-2.5 text-[15px] font-semibold leading-[1.3] text-white">
                  <T fr={f.title.fr} en={f.title.en} />
                </h3>
                <p className="m-0 text-[13px] font-light leading-[1.7] text-white/50">
                  <T fr={f.text.fr} en={f.text.en} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Missions */}
      <div className="-mt-4 p-[10px_80px_100px] max-[1024px]:px-12 max-[768px]:px-6 max-[480px]:px-4">
        <div className="mx-auto max-w-[1200px]">
          <p className="m-0 mb-2 text-[10px] font-medium uppercase tracking-[3px] text-white/35">
            <T fr={data.missionsLabel.fr} en={data.missionsLabel.en} />
          </p>
          <p className="m-0 mb-5 text-[13px] font-light text-white/45">
            <T fr={data.missionsSub.fr} en={data.missionsSub.en} />
          </p>
          <div className="vm-fr">
            <MissionTags list={data.missions.fr} />
          </div>
          <div className="vm-en">
            <MissionTags list={data.missions.en} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AccompPanels() {
  const [tab, setTab] = useState<"marque" | "expert">("marque");
  const panelsRef = useRef<HTMLDivElement>(null);

  function select(next: "marque" | "expert") {
    setTab(next);
    panelsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const tabBase =
    "inline-flex items-center gap-2 px-[22px] py-[9px] text-[11px] font-semibold whitespace-nowrap tracking-[0.3px] cursor-pointer border-none transition-all duration-300 max-[768px]:flex-1 max-[768px]:justify-center";

  return (
    <>
      <div className="flex justify-center p-[30px_80px_0] max-[1024px]:p-[24px_48px_0] max-[768px]:p-[20px_24px_0] max-[480px]:p-[16px_16px_0]">
        <div className="mx-auto inline-flex justify-center overflow-hidden rounded-full border border-white/[0.14] bg-white/[0.03] max-[768px]:w-full max-[768px]:max-w-[320px]">
          <button
            type="button"
            onClick={() => select("marque")}
            className={`${tabBase} ${
              tab === "marque"
                ? "bg-gradient-to-br from-vm-gold-light via-vm-gold to-vm-gold-dark text-white"
                : "bg-transparent text-white/55 hover:bg-white/[0.07] hover:text-white/90"
            }`}
          >
            <T fr={accompagnement.tabs.marque.fr} en={accompagnement.tabs.marque.en} />
          </button>
          <button
            type="button"
            onClick={() => select("expert")}
            className={`${tabBase} ${
              tab === "expert"
                ? "bg-gradient-to-br from-vm-gold-light via-vm-gold to-vm-gold-dark text-white"
                : "bg-transparent text-white/55 hover:bg-white/[0.07] hover:text-white/90"
            }`}
          >
            <T fr={accompagnement.tabs.expert.fr} en={accompagnement.tabs.expert.en} />
          </button>
        </div>
      </div>

      <div ref={panelsRef} className="pt-10">
        {tab === "marque" ? (
          <Panel key="marque" data={accompagnement.marque} />
        ) : (
          <Panel key="expert" data={accompagnement.expert} four />
        )}
      </div>
    </>
  );
}
