"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { site, whatsappLink, tel } from "@/data/site";
import { InstallButton } from "./Pwa";

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.98 1-3.63-.24-.37a9.82 9.82 0 0 1 15.25-12.17 9.74 9.74 0 0 1 2.87 6.94c0 5.42-4.41 9.83-9.79 9.83zm8.35-18.17A11.75 11.75 0 0 0 12.04.17C5.5.17.18 5.49.18 12.03c0 2.09.55 4.13 1.59 5.93L.08 24l6.18-1.62a11.82 11.82 0 0 0 5.77 1.47h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.48-8.39z" />
    </svg>
  );
}

export function FloatingActions() {
  const [show, setShow] = useState(false);
  const wa = whatsappLink();
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="floating">
      <InstallButton className="install-pill floating__install" />
      <button
        type="button"
        className={`floating__btn floating__top${show ? " is-visible" : ""}`}
        aria-label="Back to top"
        tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      {wa && (
        <a href={wa} className="floating__btn floating__wa" target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp, ${site.phones[0]}`}>
          <WhatsAppGlyph />
          <span className="floating__label" aria-hidden="true">WhatsApp us</span>
        </a>
      )}
      <a href={tel(site.phones[0])} className="floating__btn floating__call" aria-label={`Call ${site.phones[0]}`}>
        <Phone size={22} aria-hidden="true" />
        <span className="floating__label" aria-hidden="true">Call {site.phones[0]}</span>
      </a>
    </div>
  );
}

export { WhatsAppGlyph };
