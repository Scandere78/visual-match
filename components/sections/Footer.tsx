"use client";

import { useState } from "react";
import { footer } from "@/data/site";
import { T } from "@/components/lang/T";
import { BackToTop } from "./BackToTop";

const FOOTER_IMG = "url(/images/accomp/marque-3.png)";

export function Footer() {
  const year = new Date().getFullYear();
  const [active, setActive] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-vm-near-black">
      {/* Image plein footer, révélée au survol du logo */}
      <div
        className={`absolute inset-0 z-0 bg-cover bg-center transition-opacity duration-[1.2s] delay-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{ backgroundImage: FOOTER_IMG }}
      />

      {/* Back to top */}
      <div className="relative z-[2] mx-auto flex max-w-[1200px] justify-end p-[32px_40px_0]">
        <BackToTop />
      </div>

      {/* Colonnes */}
      <div
        className={`relative z-[2] mx-auto grid max-w-[1200px] grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 p-[80px_40px_60px] transition-opacity duration-[600ms] max-[1024px]:grid-cols-2 max-[1024px]:gap-x-[30px] max-[1024px]:gap-y-10 max-[1024px]:p-[60px_40px_50px] max-[768px]:grid-cols-1 max-[768px]:gap-8 max-[768px]:p-[50px_24px_40px] max-[480px]:p-[40px_16px_30px] ${
          active ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div>
          <p className="m-0 mb-4 text-[18px] font-bold tracking-[1px] text-white">
            {footer.brandName}
          </p>
          <p className="m-0 max-w-[280px] text-[13px] font-light leading-[1.7] text-white/45">
            <T fr={footer.brandDesc.fr} en={footer.brandDesc.en} />
          </p>
        </div>

        {footer.columns.map((col, i) => (
          <div key={i}>
            <p className="m-0 mb-5 text-[13px] font-semibold tracking-[0.5px] text-white/85">
              <T fr={col.title.fr} en={col.title.en} />
            </p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {col.links.map((link, j) => (
                <li key={j}>
                  <a
                    href={link.href}
                    className="text-[13px] font-light text-white/40 no-underline transition-colors duration-300 hover:text-vm-pink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Logo géant — image visible à travers les lettres, zoom au survol */}
      <div
        className="relative z-[2] flex cursor-pointer items-center justify-center p-[20px_0_40px]"
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
      >
        <span
          className={`select-none bg-cover bg-center bg-clip-text text-[clamp(80px,12vw,180px)] font-extrabold leading-none tracking-[-2px] text-transparent transition-transform duration-[1.4s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
            active ? "scale-[20]" : "scale-100"
          }`}
          style={{ backgroundImage: FOOTER_IMG, WebkitBackgroundClip: "text" }}
        >
          {footer.logoText}
        </span>
      </div>

      {/* Barre du bas */}
      <div
        className={`relative z-[2] mx-auto flex max-w-[1200px] items-center justify-between border-t border-white/[0.08] p-[20px_40px] transition-opacity duration-[600ms] max-[768px]:flex-col max-[768px]:gap-3 max-[768px]:p-[20px_24px] max-[768px]:text-center max-[480px]:p-4 ${
          active ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex gap-6 max-[768px]:flex-wrap max-[768px]:justify-center max-[768px]:gap-4">
          {footer.bottomLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="text-[11px] font-light text-white/30 no-underline transition-colors duration-300 hover:text-vm-pink"
            >
              {link.label}
            </a>
          ))}
        </div>
        <span className="text-[11px] font-light text-white/25">
          © {year} Copyright By {footer.copyrightAuthor}
        </span>
      </div>
    </footer>
  );
}
