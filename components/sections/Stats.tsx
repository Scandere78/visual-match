import { stats } from "@/data/stats";
import { T } from "@/components/lang/T";

/** Carte blanche flottante de chiffres clés, chevauchant Hero et Mission. */
export function Stats() {
  return (
    <section className="relative z-10 -mt-[60px] bg-[linear-gradient(180deg,transparent_0%,#3a1568_45%)] px-10 pb-0 max-[1024px]:-mt-[50px] max-[1024px]:px-6 max-[768px]:-mt-[30px] max-[768px]:px-4 max-[480px]:-mt-5 max-[480px]:px-3">
      <div className="mx-auto max-w-[1400px] rounded-[20px] bg-white shadow-[0_16px_50px_rgba(0,0,0,0.15),0_0_0_1px_rgba(232,121,160,0.06)] max-[768px]:rounded-[16px] max-[480px]:rounded-[14px]">
        <div className="grid grid-cols-4 gap-5 p-[36px_60px] max-[1024px]:p-[28px_40px] max-[768px]:grid-cols-2 max-[768px]:gap-3.5 max-[768px]:p-[22px_20px] max-[480px]:p-[18px_16px]">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="mb-1.5 bg-gradient-to-br from-vm-gold-light via-vm-gold to-vm-gold-dark bg-clip-text text-[clamp(28px,3.5vw,42px)] font-bold leading-none text-transparent max-[768px]:text-[clamp(22px,4.5vw,30px)] max-[480px]:text-[22px]">
                {s.number}
              </div>
              <div className="text-[11px] font-normal uppercase tracking-[1px] text-black/40 max-[768px]:text-[9px]">
                <T fr={s.label.fr} en={s.label.en} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
