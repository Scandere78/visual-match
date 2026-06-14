import { accompagnement } from "@/data/accompagnement";
import { valeurs } from "@/data/valeurs";
import { T } from "@/components/lang/T";
import { ValeurIconSvg, ChevronDown } from "@/components/icons";
import { AccompPanels } from "./accomp/AccompPanels";

const blocBg = [
  "bg-[linear-gradient(160deg,rgba(244,212,124,0.04)_0%,rgba(255,255,255,0.02)_100%)] border-[rgba(244,212,124,0.10)]",
  "bg-[linear-gradient(160deg,rgba(244,212,124,0.08)_0%,rgba(212,169,74,0.04)_100%)] border-[rgba(212,169,74,0.16)]",
  "bg-[linear-gradient(160deg,rgba(212,169,74,0.14)_0%,rgba(184,137,58,0.07)_100%)] border-[rgba(184,137,58,0.24)]",
  "bg-[linear-gradient(160deg,rgba(184,137,58,0.22)_0%,rgba(244,212,124,0.10)_100%)] border-[rgba(244,212,124,0.34)] shadow-[0_8px_28px_rgba(184,137,58,0.12)]",
];
const numOpacity = ["opacity-55", "opacity-75", "opacity-90", "opacity-100"];

export function Accompagnement() {
  return (
    <section
      id="accompagnement"
      className="relative overflow-x-clip overflow-y-visible bg-vm-violet-600"
    >
      <div className="vm-orb vm-orb--pink" style={{ top: "5%", right: "-10%" }} />
      <div className="vm-orb vm-orb--peach" style={{ top: "35%", left: "-12%" }} />
      <div className="vm-orb vm-orb--pink" style={{ bottom: "15%", right: "-8%" }} />

      {/* Intro centrée */}
      <div className="p-[100px_80px_0] max-[1024px]:p-[80px_48px_0] max-[768px]:p-[60px_24px_0] max-[480px]:p-[50px_16px_0]">
        <div className="mx-auto mb-[70px] block max-w-[820px] text-center max-[768px]:mb-12">
          <p className="mb-[18px] inline-block text-[10px] font-medium uppercase tracking-[3px] text-white/40">
            <T fr={accompagnement.intro.label.fr} en={accompagnement.intro.label.en} />
          </p>
          <h2 className="mx-auto mb-[22px] max-w-[760px] text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.1] text-white">
            <T fr={accompagnement.intro.title.fr} en={accompagnement.intro.title.en} />
          </h2>
          <p className="mx-auto max-w-[680px] text-[14px] font-light leading-[1.8] text-white/60">
            <T fr={accompagnement.intro.text.fr} en={accompagnement.intro.text.en} />
          </p>
        </div>

        {/* 4 blocs */}
        <div className="pb-[100px] max-[1024px]:pb-20 max-[768px]:pb-[60px] max-[480px]:pb-[50px]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-4 gap-4 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1 max-[768px]:gap-3">
            {accompagnement.blocs.map((bloc, i) => (
              <div
                key={i}
                className={`rounded-[16px] border p-[32px_24px] transition-all duration-300 hover:-translate-y-[3px] hover:brightness-[1.08] ${blocBg[i]}`}
              >
                <div
                  className={`mb-4 bg-gradient-to-br from-vm-gold-light via-vm-gold to-vm-gold-dark bg-clip-text text-[28px] font-bold leading-none text-transparent ${numOpacity[i]}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="m-0 mb-2 text-[15px] font-semibold leading-[1.3] text-white">
                  <T fr={bloc.title.fr} en={bloc.title.en} />
                </h3>
                <p className="m-0 text-[13px] font-light leading-[1.65] text-white/50">
                  <T fr={bloc.text.fr} en={bloc.text.en} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Toggle + panneaux */}
      <AccompPanels />

      {/* Valeurs (accordéon) */}
      <div
        id="valeurs"
        className="relative scroll-mt-20 p-[80px_80px_100px] max-[1024px]:p-[70px_48px_80px] max-[768px]:p-[60px_24px_70px] max-[480px]:p-[50px_16px_60px]"
      >
        <div className="relative z-[1] mx-auto max-w-[880px]">
          <div className="mx-auto mb-[50px] max-w-[720px] text-center max-[768px]:mb-10">
            <p className="m-0 text-[10px] font-medium uppercase tracking-[3px] text-white/40">
              <T fr={accompagnement.valeursHead.label.fr} en={accompagnement.valeursHead.label.en} />
            </p>
            <h2 className="mb-4 mt-3 text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.15] text-white">
              <T fr={accompagnement.valeursHead.title.fr} en={accompagnement.valeursHead.title.en} />
            </h2>
            <p className="m-0 text-[14px] font-light leading-[1.75] text-white/60">
              <T fr={accompagnement.valeursHead.intro.fr} en={accompagnement.valeursHead.intro.en} />
            </p>
          </div>

          <div className="flex flex-col">
            {valeurs.map((v, i) => (
              <details
                key={i}
                className="vm-valeur border-t border-white/10 last:border-b last:border-white/10"
              >
                <summary className="grid cursor-pointer select-none grid-cols-[36px_40px_1fr_24px] items-center gap-[18px] p-[18px_8px] max-[768px]:grid-cols-[28px_36px_1fr_20px] max-[768px]:gap-3 max-[768px]:p-[16px_4px] max-[480px]:grid-cols-[32px_1fr_20px] max-[480px]:gap-2.5">
                  <span className="text-[11px] font-medium tracking-[2px] text-white/35 max-[768px]:text-[10px] max-[768px]:tracking-[1.5px] max-[480px]:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[linear-gradient(135deg,rgba(255,184,140,0.22),rgba(232,121,160,0.22))] text-vm-peach max-[768px]:h-9 max-[768px]:w-9">
                    <ValeurIconSvg icon={v.icon} className="h-[18px] w-[18px] max-[768px]:h-4 max-[768px]:w-4" />
                  </span>
                  <span className="vm-valeur-title text-[15px] font-semibold leading-[1.35] text-white transition-colors duration-[250ms] max-[768px]:text-[14px]">
                    <T fr={v.title.fr} en={v.title.en} />
                  </span>
                  <span className="vm-valeur-chevron flex h-6 w-6 items-center justify-center text-white/50 transition-[transform,color] duration-300">
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </summary>
                <div className="vm-valeur-body p-[0_8px_24px_102px] max-[768px]:p-[0_4px_20px_76px] max-[480px]:p-[0_4px_18px_42px]">
                  <p className="m-0 text-[14px] font-light leading-[1.8] text-white/60 max-[768px]:text-[13px]">
                    <T fr={v.description.fr} en={v.description.en} />
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
