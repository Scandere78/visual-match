import { mission } from "@/data/mission";
import { T } from "@/components/lang/T";

export function Mission() {
  return (
    <section
      id="mission"
      className="relative overflow-x-clip overflow-y-visible bg-vm-violet-600 p-[40px_40px_100px] max-[968px]:p-[40px_24px_70px] max-[480px]:p-[32px_16px_50px]"
    >
      <div className="vm-orb vm-orb--pink-light" style={{ top: "-10%", left: "-10%" }} />
      <div className="vm-orb vm-orb--peach-light" style={{ bottom: "-20%", right: "-8%" }} />

      <div className="relative z-[1] mx-auto grid max-w-[1400px] grid-cols-2 items-start gap-[60px] max-[968px]:grid-cols-1 max-[968px]:gap-8">
        <div>
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[3px] text-white/50">
            <T fr={mission.label.fr} en={mission.label.en} />
          </p>
          <h2 className="m-0 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.1] text-white">
            <T fr={mission.title.fr} en={mission.title.en} />
          </h2>
        </div>

        <div className="flex flex-col gap-7 pt-9 max-[968px]:pt-0">
          {mission.paragraphs.map((p, i) => (
            <p key={i} className="m-0 text-[14px] font-light leading-[1.7] text-white/70">
              <T fr={p.fr} en={p.en} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
