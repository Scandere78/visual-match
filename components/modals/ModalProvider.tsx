"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { SolutionModal } from "./SolutionModal";
import { PlansModal } from "./PlansModal";

interface ModalApi {
  openSolution: () => void;
  openPlans: () => void;
}

const ModalContext = createContext<ModalApi | null>(null);

/** Donne accès aux 2 modales depuis n'importe quel CTA (Hero, CTA Final). */
export function useModals(): ModalApi {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModals doit être utilisé dans <ModalProvider>");
  return ctx;
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [solution, setSolution] = useState(false);
  const [plans, setPlans] = useState(false);

  return (
    <ModalContext.Provider
      value={{ openSolution: () => setSolution(true), openPlans: () => setPlans(true) }}
    >
      {children}
      <SolutionModal open={solution} onClose={() => setSolution(false)} />
      <PlansModal open={plans} onClose={() => setPlans(false)} />
    </ModalContext.Provider>
  );
}
