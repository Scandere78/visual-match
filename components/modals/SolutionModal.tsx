"use client";

import { Modal, ModalHeader, ModalTimeline } from "./Modal";
import { solutionModal } from "@/data/modals";
import { ContactFormFields } from "./ContactFormFields";

export function SolutionModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [before, gold, after] = solutionModal.titleParts;

  return (
    <Modal open={open} onClose={onClose}>
      <ModalHeader
        label={solutionModal.label}
        title={
          <>
            {before}
            <em className="bg-gradient-to-br from-vm-gold-light to-vm-gold bg-clip-text not-italic text-transparent">
              {gold}
            </em>
            {after}
          </>
        }
        intro={solutionModal.intro}
      />
      <ModalTimeline steps={solutionModal.steps} />

      <div className="border-t border-white/[0.08] pt-9">
        <h3 className="mb-2 text-center text-[22px] font-bold text-white">
          {solutionModal.form.title}
        </h3>
        <p className="mb-7 text-center text-[12px] font-light text-white/50">
          {solutionModal.form.sub}
        </p>
        <ContactFormFields onSubmitted={onClose} />
      </div>
    </Modal>
  );
}
