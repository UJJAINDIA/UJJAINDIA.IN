"use client";

/* "Let's talk" popup. Any link with a data-enquiry attribute opens it (the link still works without JavaScript). */
import { useCallback, useEffect, useRef, useState } from "react";
import { Mail, Phone, X, Clock, ShieldCheck } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { WhatsAppGlyph } from "./Floating";
import { site, tel, whatsappLink } from "@/data/site";

export function openEnquiry(intent = "project") {
  window.dispatchEvent(new CustomEvent("ujj:enquiry", { detail: { intent } }));
}

export function EnquiryModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [intent, setIntent] = useState("project");
  const [key, setKey] = useState(0);
  const wa = whatsappLink();

  const open = useCallback((i: string) => {
    const d = ref.current;
    if (!d || d.open) return;
    setIntent(i || "project");
    setKey((k) => k + 1);
    window.dispatchEvent(new Event("ujj:overlay-open"));
    d.showModal();
    document.documentElement.classList.add("modal-open");
  }, []);

  useEffect(() => {
    // Capture phase on window, so this runs before page-level link handlers.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.("[data-enquiry]");
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      open(a.getAttribute("data-enquiry") || "project");
    };
    const onEvt = (e: Event) => open((e as CustomEvent).detail?.intent ?? "project");
    window.addEventListener("click", onClick, true);
    window.addEventListener("ujj:enquiry", onEvt);
    return () => { window.removeEventListener("click", onClick, true); window.removeEventListener("ujj:enquiry", onEvt); };
  }, [open]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="enq"
      aria-labelledby="enq-title"
      onClose={() => document.documentElement.classList.remove("modal-open")}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      <div className="enq__panel">
  <button type="button" className="enq__close" onClick={close} aria-label="Close"><X size={20} aria-hidden="true" /></button>
        <aside className="enq__aside">
          <span className="enq__orb" aria-hidden="true" />
          <p className="enq__eyebrow">Let&apos;s talk</p>
          <h2 id="enq-title">Tell us about your idea</h2>
          <p className="enq__lede">A senior engineer reads every enquiry and replies within one business day.</p>
          <ol className="enq__steps">
            <li><b>We reply</b><span>within one business day</span></li>
            <li><b>Short call</b><span>to understand your goals</span></li>
            <li><b>Clear proposal</b><span>with scope, timeline and estimate</span></li>
          </ol>
          <div className="enq__quick">
            <a href={tel(site.phones[0])}><Phone size={16} aria-hidden="true" />{site.phones[0]}</a>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppGlyph />WhatsApp</a>}
            <a href={`mailto:${site.email}`}><Mail size={16} aria-hidden="true" />{site.email}</a>
          </div>
          <p className="enq__trust"><Clock size={14} aria-hidden="true" /> Reply in 1 business day <ShieldCheck size={14} aria-hidden="true" /> Details kept private</p>
        </aside>
        <div className="enq__form">
          <ContactForm key={key} idPrefix="m" initialIntent={intent} />
        </div>
      </div>
    </dialog>
  );
}
