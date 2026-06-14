"use client";

import { useState, type FormEvent } from "react";
import { contact, whatsappNumber } from "@/data/contact";
import { site } from "@/data/site";
import { T } from "@/components/lang/T";
import { buildMailto } from "@/lib/contact";
import { ArrowRight, ArrowUpRight, Check, LinkedInIcon, InstagramIcon } from "@/components/icons";

const inputCls =
  "w-full box-border rounded-[12px] border border-white/30 bg-white/95 px-[18px] py-3.5 text-[14px] font-normal text-[#1a1a1a] outline-none transition-all duration-300 placeholder:text-black/35 focus:border-vm-pink focus:bg-white focus:shadow-[0_0_0_3px_rgba(232,121,160,0.15)] max-[480px]:px-4 max-[480px]:py-3 max-[480px]:text-[16px]";
const labelCls =
  "text-[11px] font-semibold uppercase tracking-[1px] text-white/50";
const selectCls = `${inputCls} cursor-pointer appearance-none pr-11 [&>option]:bg-white [&>option]:text-[#1a1a1a]`;

const chevronSvg =
  "url(\"data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(0,0,0,0.35)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' xmlns='http://www.w3.org/2000/svg'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")";
const selectStyle = {
  backgroundImage: chevronSvg,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 16px center",
} as const;

export function Contact() {
  const [subject, setSubject] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    window.location.href = buildMailto({
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      subject,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    });
    setSent(true);
  }

  return (
    <section id="contact" className="relative overflow-x-clip overflow-y-visible bg-vm-violet-800">
      {/* Orbes décoratifs (spécifiques au contact) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -right-[10%] -top-[20%] h-[500px] w-[500px] rounded-full bg-vm-pink opacity-20 blur-[100px] max-[768px]:h-[300px] max-[768px]:w-[300px]" />
        <div className="absolute -bottom-[15%] -left-[10%] h-[400px] w-[400px] rounded-full bg-vm-peach opacity-20 blur-[100px] max-[768px]:h-[250px] max-[768px]:w-[250px]" />
      </div>

      <div className="relative z-[2] mx-auto max-w-[1200px] p-[100px_80px] max-[1100px]:p-[80px_48px] max-[768px]:p-[70px_24px] max-[480px]:p-[50px_16px]">
        <div className="grid grid-cols-2 items-start gap-20 max-[1100px]:gap-[60px] max-[768px]:grid-cols-1 max-[768px]:gap-[50px]">
          {/* Colonne gauche — infos */}
          <div>
            <p className="m-0 mb-6 text-[10px] font-medium uppercase tracking-[3px] text-white/40">
              <T fr={contact.label.fr} en={contact.label.en} />
            </p>
            <h2 className="m-0 mb-5 text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] text-white max-[768px]:text-[32px] max-[480px]:text-[26px]">
              <T fr={contact.title.fr} en={contact.title.en} />
            </h2>
            <p className="m-0 mb-10 text-[15px] font-light leading-[1.75] text-white/55 max-[768px]:mb-[30px]">
              <T fr={contact.text.fr} en={contact.text.en} />
            </p>

            {/* Téléphone WhatsApp */}
            <a
              href={`https://wa.me/${whatsappNumber(site.phone)}`}
              target="_blank"
              rel="noopener"
              className="mb-6 inline-flex items-center gap-3.5 rounded-[14px] border border-white/10 bg-white/[0.06] px-6 py-4 no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] max-[480px]:gap-3 max-[480px]:px-[18px] max-[480px]:py-3.5"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-vm-peach to-vm-pink text-white max-[480px]:h-[38px] max-[480px]:w-[38px]">
                <WhatsAppIcon />
              </span>
              <span className="text-[18px] font-semibold tracking-[0.5px] text-white max-[480px]:text-[16px]">
                {site.phone}
              </span>
            </a>

            {/* Réseaux */}
            <div className="flex flex-col gap-3">
              <SocialRow
                href={site.linkedin.url}
                name="LinkedIn"
                handle={site.linkedin.handle}
                icon={<LinkedInIcon width={20} height={20} />}
              />
              <SocialRow
                href={site.instagram.url}
                name="Instagram"
                handle={site.instagram.handle}
                icon={<InstagramIcon width={20} height={20} />}
              />
            </div>
          </div>

          {/* Colonne droite — formulaire */}
          <div className="pt-5 max-[768px]:pt-0">
            {sent && (
              <div className="mb-6 flex items-center gap-3 rounded-[14px] border border-vm-peach/30 bg-vm-peach/10 px-6 py-5 text-[14px] font-medium text-vm-peach">
                <Check width={24} height={24} />
                <span>
                  <T fr="Message envoyé !" en="Message sent!" />
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className={labelCls}>
                  <T fr="Nom" en="Name" />
                </label>
                <input id="contact-name" name="name" type="text" required placeholder="Votre nom" className={inputCls} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className={labelCls}>Email</label>
                <input id="contact-email" name="email" type="email" required placeholder="votre@email.com" className={inputCls} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-phone" className={labelCls}>
                  <T fr="Téléphone (optionnel)" en="Phone (optional)" />
                </label>
                <input id="contact-phone" name="phone" type="tel" placeholder="+33 6 12 34 56 78" className={inputCls} />
              </div>
              <div className="flex flex-col gap-2">
                <label className={labelCls}>
                  <T fr="Objet" en="Subject" />
                </label>
                <select
                  aria-label="Objet"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  style={selectStyle}
                  className={`${selectCls} vm-fr`}
                >
                  <option value="" disabled>Objet de votre demande</option>
                  <option value="Projet">Démarrer un projet</option>
                  <option value="Devis">Obtenir un devis</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Autre">Autre</option>
                </select>
                <select
                  aria-label="Subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  style={selectStyle}
                  className={`${selectCls} vm-en`}
                >
                  <option value="" disabled>Subject of your request</option>
                  <option value="Projet">Start a project</option>
                  <option value="Devis">Get a quote</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Autre">Other</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className={labelCls}>Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Décrivez votre projet ou votre question..."
                  className={`${inputCls} min-h-[120px] resize-y`}
                />
              </div>
              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center gap-2.5 self-start rounded-full bg-gradient-to-br from-vm-peach to-vm-pink px-8 py-4 text-[14px] font-semibold tracking-[0.3px] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(232,121,160,0.4)] active:translate-y-0 max-[480px]:w-full max-[480px]:px-6 max-[480px]:py-[15px]"
              >
                <T fr="Envoyer" en="Send" />
                <ArrowRight width={16} height={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialRow({
  href,
  name,
  handle,
  icon,
}: {
  href: string;
  name: string;
  handle: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="group flex items-center gap-3.5 rounded-[14px] border border-white/[0.08] bg-white/[0.04] px-5 py-4 no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-white/[0.08] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] max-[480px]:gap-3 max-[480px]:px-4 max-[480px]:py-3.5"
    >
      <span className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[10px] bg-white/[0.06] text-white transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-vm-peach group-hover:to-vm-pink max-[480px]:h-[38px] max-[480px]:w-[38px]">
        {icon}
      </span>
      <span className="flex flex-1 flex-col gap-0.5 text-left">
        <span className="text-[14px] font-semibold leading-[1.2] text-white">{name}</span>
        <span className="text-[12px] font-normal text-white/40">{handle}</span>
      </span>
      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center text-white/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white">
        <ArrowUpRight width={14} height={14} />
      </span>
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016a9.87 9.87 0 01-5.031-1.378l-.36-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.825 9.825 0 016.987 2.898 9.825 9.825 0 012.892 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
