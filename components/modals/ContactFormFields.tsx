"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "@/components/icons";
import { buildMailto } from "@/lib/contact";

const inputCls =
  "rounded-[10px] border border-white/10 bg-white/[0.04] px-[14px] py-3 text-[13px] text-white outline-none transition-[border-color,background] duration-[250ms] placeholder:text-white/30 focus:border-vm-gold/50 focus:bg-white/[0.06]";
const labelCls =
  "text-[11px] font-medium uppercase tracking-[1px] text-white/50";

/** Formulaire de contact de la modale « Trouver sa solution VM » (FR, fond sombre). */
export function ContactFormFields({ onSubmitted }: { onSubmitted?: () => void }) {
  const [subject, setSubject] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      subject,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    window.location.href = buildMailto(data);
    onSubmitted?.();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-[14px] grid grid-cols-2 gap-[14px] max-[768px]:grid-cols-1 max-[768px]:gap-0">
        <div className="mb-0 flex flex-col gap-1.5 max-[768px]:mb-[14px]">
          <label htmlFor="modal-name" className={labelCls}>Nom</label>
          <input id="modal-name" name="name" type="text" placeholder="Votre nom" required className={inputCls} />
        </div>
        <div className="mb-0 flex flex-col gap-1.5">
          <label htmlFor="modal-email" className={labelCls}>Email</label>
          <input id="modal-email" name="email" type="email" placeholder="votre@email.com" required className={inputCls} />
        </div>
      </div>
      <div className="mb-[14px] flex flex-col gap-1.5">
        <label htmlFor="modal-phone" className={labelCls}>Téléphone (optionnel)</label>
        <input id="modal-phone" name="phone" type="tel" placeholder="+33 6 12 34 56 78" className={inputCls} />
      </div>
      <div className="mb-[14px] flex flex-col gap-1.5">
        <label htmlFor="modal-subject" className={labelCls}>Objet</label>
        <select
          id="modal-subject"
          name="subject"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={`${inputCls} [&>option]:bg-vm-ink [&>option]:text-white`}
        >
          <option value="" disabled>Objet de votre demande</option>
          <option value="Projet">Démarrer un projet</option>
          <option value="Devis">Obtenir un devis</option>
          <option value="Collaboration">Collaboration</option>
          <option value="Autre">Autre</option>
        </select>
      </div>
      <div className="mb-[14px] flex flex-col gap-1.5">
        <label htmlFor="modal-message" className={labelCls}>Message</label>
        <textarea
          id="modal-message"
          name="message"
          rows={4}
          placeholder="Décrivez votre projet ou votre question..."
          required
          className={`${inputCls} min-h-[90px] resize-y`}
        />
      </div>
      <button
        type="submit"
        className="mx-auto mt-3 flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-vm-gold-light to-vm-gold px-8 py-[14px] text-[13px] font-semibold text-vm-ink transition-all duration-300 hover:from-vm-gold hover:to-vm-gold-dark hover:text-white hover:-translate-y-px"
      >
        Envoyer
        <ArrowRight width={14} height={14} />
      </button>
    </form>
  );
}
