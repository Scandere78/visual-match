"use client";

import { useEffect, type ReactNode } from "react";
import { Close } from "@/components/icons";

/**
 * Coquille de modale reprenant `.vm-modal` du thème :
 * overlay flouté + conteneur sombre centré, fade + slide à l'ouverture.
 * Toujours montée, pilotée par `open` (opacité/visibilité) pour un fondu propre.
 */
export function Modal({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  // Échap pour fermer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[2000] flex h-full w-full items-center justify-center transition-opacity duration-[350ms] ${
        open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
      }`}
    >
      <div
        className="absolute inset-0 bg-black/[0.78] backdrop-blur-[8px]"
        onClick={onClose}
      />
      <div
        className={`relative flex max-h-[90vh] w-[92%] max-w-[880px] flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-vm-ink transition-transform duration-[350ms] max-[768px]:w-[95%] max-[768px]:rounded-[18px] max-[480px]:max-h-[95vh] ${
          open ? "translate-y-0" : "translate-y-5"
        }`}
      >
        <button
          type="button"
          aria-label="Fermer"
          onClick={onClose}
          className="absolute right-[18px] top-[18px] z-[5] flex h-[34px] w-[34px] items-center justify-center rounded-full border-none bg-white/[0.08] text-white transition-colors duration-[250ms] hover:bg-white/[0.18]"
        >
          <Close width={20} height={20} />
        </button>
        <div className="overflow-y-auto p-[50px_44px_44px] max-[768px]:p-[50px_24px_32px] max-[480px]:p-[50px_16px_24px]">
          {children}
        </div>
      </div>
    </div>
  );
}

/** En-tête de modale (label + titre + intro), centré. */
export function ModalHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: ReactNode;
  intro: string;
}) {
  return (
    <div className="mx-auto mb-9 max-w-[640px] text-center">
      <p className="mb-[14px] text-[10px] font-medium uppercase tracking-[3px] text-white/50">
        {label}
      </p>
      <h2 className="mb-[14px] text-[clamp(22px,2.6vw,30px)] font-bold leading-[1.2] text-white">
        {title}
      </h2>
      <p className="m-0 text-[13px] font-light leading-[1.7] text-white/55">{intro}</p>
    </div>
  );
}

/** Timeline verticale à puces dorées (5 étapes). */
export function ModalTimeline({
  steps,
}: {
  steps: { title: string; text: string }[];
}) {
  return (
    <div className="relative mx-auto mb-10 flex max-w-[680px] flex-col gap-[22px] before:absolute before:bottom-[18px] before:left-[19px] before:top-[18px] before:w-px before:bg-gradient-to-b before:from-vm-gold/40 before:to-vm-gold/10 before:content-['']">
      {steps.map((step, i) => (
        <div key={i} className="relative flex items-start gap-4">
          <div className="z-[1] flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-vm-gold-light via-vm-gold to-vm-gold-dark text-[14px] font-bold text-vm-ink max-[480px]:h-8 max-[480px]:w-8 max-[480px]:text-[12px]">
            {i + 1}
          </div>
          <div className="flex-1 pt-1.5">
            <h3 className="mb-1.5 text-[14px] font-semibold text-white">{step.title}</h3>
            <p className="m-0 text-[12.5px] font-light leading-[1.6] text-white/55">
              {step.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
