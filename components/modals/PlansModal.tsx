"use client";

import { Modal, ModalHeader, ModalTimeline } from "./Modal";
import { plansModal } from "@/data/modals";
import { Check } from "@/components/icons";

export function PlansModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose}>
      <ModalHeader label={plansModal.label} title={plansModal.title} intro={plansModal.intro} />
      <ModalTimeline steps={plansModal.steps} />

      <div className="mt-2 border-t border-white/[0.08] pt-9">
        <h3 className="mb-2 text-center text-[22px] font-bold text-white">
          {plansModal.plansTitle}
        </h3>
        <p className="mb-[30px] text-center text-[12px] font-light text-white/50">
          {plansModal.plansSub}
        </p>

        <div className="grid grid-cols-2 gap-5 max-[768px]:grid-cols-1 max-[768px]:gap-4">
          {plansModal.plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-[16px] border p-[28px_22px] ${
                plan.featured
                  ? "border-vm-gold/30 bg-gradient-to-b from-vm-gold/10 to-vm-gold-dark/[0.04]"
                  : "border-white/[0.08] bg-white/[0.03]"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-[10px] left-1/2 -translate-x-1/2 rounded-[20px] bg-gradient-to-br from-vm-gold-light to-vm-gold-dark px-[14px] py-1 text-[10px] font-bold uppercase tracking-[1px] text-vm-ink">
                  {plan.badge}
                </div>
              )}
              <h4 className="mb-[14px] text-[18px] font-semibold text-white">{plan.name}</h4>
              <div className="mb-[10px] flex items-baseline gap-1">
                <span className="text-[34px] font-bold text-white">{plan.price}</span>
                <span className="text-[13px] font-light text-white/45">{plan.period}</span>
              </div>
              <p className="mb-5 text-[12px] font-light leading-[1.55] text-white/50">
                {plan.description}
              </p>
              <ul className="mb-[22px] flex flex-grow list-none flex-col gap-2 p-0">
                {plan.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[12px] font-light leading-[1.45] text-white/70"
                  >
                    <Check width={14} height={14} className="mt-0.5 shrink-0 text-vm-gold" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={plan.ctaHref}
                onClick={onClose}
                className={`block rounded-full px-5 py-3 text-center text-[12px] font-semibold no-underline transition-all duration-300 ${
                  plan.featured
                    ? "border border-transparent bg-gradient-to-br from-vm-gold-light to-vm-gold text-vm-ink hover:from-vm-gold hover:to-vm-gold-dark hover:text-white"
                    : "border border-white/[0.18] bg-white/[0.08] text-white hover:border-transparent hover:bg-gradient-to-br hover:from-vm-gold-light hover:to-vm-gold-dark hover:text-vm-ink"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
