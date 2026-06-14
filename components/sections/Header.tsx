"use client";

import { useState } from "react";
import Image from "next/image";
import { navLinks } from "@/data/nav";
import { toggleLang } from "@/components/lang/toggle-lang";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 z-[1000] w-full bg-black/35 py-4 pr-10 pl-20 backdrop-blur-[8px] max-[968px]:px-6 max-[968px]:py-[14px] max-[480px]:px-4 max-[480px]:py-3">
        <div className="relative mx-auto flex max-w-[1400px] items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center" aria-label="Visual Match">
            <Image
              src="/logo.png"
              alt="Visual Match"
              width={430}
              height={189}
              priority
              className="h-10 w-auto max-[480px]:h-8"
            />
          </a>

          {/* Navigation desktop — centrée */}
          <nav className="absolute left-1/2 flex -translate-x-1/2 items-center gap-8 max-[968px]:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13px] font-normal capitalize tracking-[0.5px] text-white/85 transition-colors duration-300 hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-gradient-to-br after:from-vm-peach-2 after:to-[#9b83ac] after:transition-[width] after:duration-300 after:content-[''] hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Switcher FR / EN */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className="shrink-0 cursor-pointer rounded-[20px] border border-white/35 bg-transparent px-[14px] py-[5px] text-[11px] font-bold tracking-[0.1em] text-white transition-[border-color,background] hover:border-white/80 hover:bg-white/10"
          >
            <span className="vm-fr">EN</span>
            <span className="vm-en">FR</span>
          </button>

          {/* Burger mobile */}
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="hidden cursor-pointer flex-col gap-[5px] border-none bg-transparent p-1 max-[968px]:flex"
          >
            <span
              className={`block h-0.5 w-6 rounded-sm bg-white transition-all duration-300 ${menuOpen ? "translate-x-[5px] translate-y-[5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 rounded-sm bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 rounded-sm bg-white transition-all duration-300 ${menuOpen ? "translate-x-[5px] -translate-y-[5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </header>

      {/* Menu mobile overlay */}
      <div
        className={`fixed inset-0 z-[999] hidden h-screen w-full flex-col items-center justify-center gap-7 bg-black/95 backdrop-blur-[20px] transition-all duration-[400ms] max-[968px]:flex ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-[22px] font-light tracking-[1px] text-white no-underline transition-colors duration-300 hover:text-vm-peach-2"
          >
            {link.label}
          </a>
        ))}

        <div className="mt-5 flex gap-4">
          <button
            type="button"
            onClick={() => {
              toggleLang();
              setMenuOpen(false);
            }}
            className="text-base font-normal text-white opacity-50 transition-opacity duration-300 hover:opacity-100"
          >
            <span className="vm-fr">EN</span>
            <span className="vm-en">FR</span>
          </button>
        </div>
      </div>
    </>
  );
}
