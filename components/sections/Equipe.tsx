import Image from "next/image";
import { equipe } from "@/data/equipe";
import { T } from "@/components/lang/T";
import { LinkedInIcon } from "@/components/icons";

export function Equipe() {
  return (
    <section
      id="equipe"
      className="vm-equipe relative overflow-x-clip overflow-y-visible bg-vm-cream p-[120px_40px] max-[1024px]:p-[80px_32px] max-[768px]:p-[60px_24px] max-[480px]:p-[50px_16px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-vm-cream/60" />

      <div className="relative z-[1] mx-auto grid max-w-[1200px] grid-cols-2 items-start gap-20 max-[1024px]:gap-[50px] max-[768px]:grid-cols-1 max-[768px]:gap-10">
        {/* Colonne gauche */}
        <div className="sticky top-[120px] max-w-[460px] max-[1024px]:static max-[768px]:max-w-full max-[768px]:text-center">
          <p className="mb-5 text-[10px] font-medium uppercase tracking-[3px] text-black/35">
            <T fr={equipe.label.fr} en={equipe.label.en} />
          </p>
          <h2 className="m-0 mb-4 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.05] text-vm-violet-600">
            <T fr={equipe.title.fr} en={equipe.title.en} />
          </h2>
          <p className="m-0 mb-8 text-[13px] font-light leading-[1.75] text-black/50">
            <T fr={equipe.description.fr} en={equipe.description.en} />
          </p>
        </div>

        {/* Colonne droite — cards */}
        <div className="grid grid-cols-2 gap-5 max-[768px]:mx-auto max-[768px]:max-w-[500px] max-[480px]:gap-3.5">
          {equipe.members.map((m, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-[14px] bg-vm-sand shadow-[0_8px_28px_rgba(0,0,0,0.1)] transition-all duration-[400ms] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.16),0_0_0_1px_rgba(232,121,160,0.12)] max-[480px]:rounded-xl"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={`/images/equipe/${i + 1}.png`}
                  alt={m.name}
                  fill
                  sizes="(max-width: 768px) 250px, 290px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute bottom-0 left-0 h-[55%] w-full bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.65)_100%)]" />
              </div>
              <div className="absolute bottom-0 left-0 z-[2] w-full p-5 max-[480px]:p-4">
                <p className="m-0 mb-0.5 text-[15px] font-bold leading-[1.2] text-white max-[480px]:text-[14px]">
                  {m.name}
                </p>
                <p className="m-0 mb-2 text-[11px] font-medium tracking-[0.3px] text-white/75 max-[480px]:text-[10px]">
                  <T fr={m.role.fr} en={m.role.en} />
                </p>
                <p className="m-0 text-[11px] font-light leading-[1.5] text-white/70 max-[480px]:text-[10px]">
                  <T fr={m.bio.fr} en={m.bio.en} />
                </p>
                {m.linkedinUrl && (
                  <a
                    href={m.linkedinUrl}
                    target="_blank"
                    rel="noopener"
                    className="mt-2.5 inline-flex items-center gap-1.5 border-b border-white/15 pb-0.5 text-[10px] font-normal uppercase tracking-[0.5px] text-white/55 no-underline transition-colors duration-[250ms] hover:border-vm-pink hover:text-vm-pink"
                  >
                    <LinkedInIcon width={13} height={13} />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
