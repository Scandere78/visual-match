import { marques, type MarqueItem } from "@/data/marques";
import { T } from "@/components/lang/T";

const itemCls =
  "inline-flex items-center font-sans text-[50px] font-normal uppercase leading-[0.98] text-white/30 whitespace-nowrap transition-colors duration-300 hover:text-white/60 after:mx-[14px] after:inline-block after:align-middle after:text-[10px] after:text-white/20 after:content-['•'] max-[768px]:text-[32px] max-[768px]:after:mx-2.5 max-[480px]:text-[24px] max-[480px]:after:mx-2";

const separatorCls =
  "inline-flex items-center justify-center px-9 align-middle leading-none before:block before:h-3 before:w-3 before:rounded-full before:bg-[linear-gradient(135deg,#f4d47c_0%,#d4a94a_50%,#b8893a_100%)] before:shadow-[0_0_24px_rgba(212,169,74,0.6),0_0_0_4px_rgba(212,169,74,0.12)] before:content-[''] max-[768px]:px-[22px] max-[768px]:before:h-[9px] max-[768px]:before:w-[9px]";

/** Liste d'items rendue 2× pour un défilement infini sans couture. */
function Items({ items }: { items: MarqueItem[] }) {
  return (
    <>
      {[0, 1].map((dup) =>
        items.map((it, i) =>
          it.type === "marque" ? (
            <span key={`${dup}-${i}`} className={itemCls} aria-hidden={dup === 1 || undefined}>
              {it.name}
            </span>
          ) : (
            <span key={`${dup}-${i}`} className={separatorCls} aria-hidden />
          ),
        ),
      )}
    </>
  );
}

export function Marques() {
  return (
    <section
      id="marques"
      className="relative overflow-x-clip overflow-y-visible bg-[linear-gradient(180deg,#1a0a2e_0%,#0a0a0a_25%)] p-[100px_0_80px] max-[768px]:p-[70px_0_60px] max-[480px]:p-[50px_0_40px]"
    >
      <div className="vm-orb vm-orb--pink" style={{ top: "-20%", left: "-10%" }} />
      <div className="vm-orb vm-orb--peach" style={{ bottom: "-20%", right: "-8%" }} />

      <div className="mb-[50px] px-20 text-left max-[1024px]:px-10 max-[768px]:mb-9 max-[768px]:px-6 max-[480px]:mb-7 max-[480px]:px-4">
        <p className="mb-3.5 text-[11px] font-medium uppercase tracking-[3px] text-white/40">
          <T fr={marques.label.fr} en={marques.label.en} />
        </p>
        <h2 className="m-0 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.15] text-white">
          <T fr={marques.title.fr} en={marques.title.en} />
        </h2>
      </div>

      <div className="mb-0.5 overflow-hidden whitespace-nowrap">
        <div className="inline-flex items-center whitespace-nowrap will-change-transform animate-[vm-marquee-left_25s_linear_infinite]">
          <Items items={marques.items} />
        </div>
      </div>

      <div className="relative mb-0.5 overflow-hidden whitespace-nowrap after:mt-4 after:block after:h-[3px] after:w-full after:bg-[linear-gradient(90deg,transparent_5%,#ffb88c_30%,#e879a0_70%,transparent_95%)] after:opacity-60 after:content-['']">
        <div className="inline-flex items-center whitespace-nowrap will-change-transform animate-[vm-marquee-right_25s_linear_infinite]">
          <Items items={marques.items} />
        </div>
      </div>
    </section>
  );
}
