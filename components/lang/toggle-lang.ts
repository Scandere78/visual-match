/** Bascule FR <-> EN en ajoutant/retirant `lang-en` sur <html>, persistée en localStorage. */
export function toggleLang() {
  const isEn = document.documentElement.classList.toggle("lang-en");
  try {
    localStorage.setItem("vm-lang", isEn ? "en" : "fr");
  } catch {
    /* localStorage indisponible — ignore */
  }
}

/** Script injecté dans <head> pour appliquer la langue avant le 1er rendu (anti-FOUC). */
export const LANG_INIT_SCRIPT = `(function(){try{if(localStorage.getItem('vm-lang')==='en'){document.documentElement.classList.add('lang-en');}}catch(e){}})();`;
