"use client";

import { useEffect, useState } from "react";
import { Check, Download, Share, SquarePlus, WifiOff, X, Zap } from "lucide-react";
import { site } from "@/data/site";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

const DISMISS_KEY = "ujj-install-dismissed";
const OPEN_EVENT = "ujj:install";

const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
};

/** Opens the install popup from anywhere (menu, footer). */
export function openInstall() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const STATIC_COPY = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

function useInstallState() {
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInstalled(standalone);
    const ua = navigator.userAgent;
    setIos(/iphone|ipad|ipod/i.test(ua) && !/crios|fxios/i.test(ua));
    const onBip = (e: Event) => { e.preventDefault(); setEvt(e as BIPEvent); };
    const onInstalled = () => { setInstalled(true); setEvt(null); };
    window.addEventListener("beforeinstallprompt", onBip);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onBip); window.removeEventListener("appinstalled", onInstalled); };
  }, []);
  return { evt, setEvt, ios, installed, available: !STATIC_COPY && !installed && (Boolean(evt) || ios) };
}

/** A button that only appears when the browser can actually install the app. */
export function InstallButton({ className = "install-pill", label = "Install app" }: { className?: string; label?: string }) {
  const { available } = useInstallState();
  if (!available) return null;
  return (
    <button type="button" className={className} onClick={openInstall}>
      <Download size={18} aria-hidden="true" /> {label}
    </button>
  );
}

export function Pwa() {
  const { evt, setEvt, ios, available } = useInstallState();
  const [open, setOpen] = useState(false);

  // Register the service worker on real web origins only (not file:// or the preview viewer).
  useEffect(() => {
    if (STATIC_COPY || !("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
    if (process.env.NODE_ENV !== "production" && location.hostname !== "localhost") return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
  }, []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // Offer the popup once, after the visitor has spent a little time on the site.
  useEffect(() => {
    if (!available) return;
    const last = Number(store.get(DISMISS_KEY) || 0);
    if (Date.now() - last < 7 * 864e5) return;
    const t = setTimeout(() => setOpen(true), 25000);
    return () => clearTimeout(t);
  }, [available]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const close = () => { setOpen(false); store.set(DISMISS_KEY, String(Date.now())); };
  const install = async () => {
    if (!evt) return;
    await evt.prompt();
    await evt.userChoice;
    setEvt(null);
    setOpen(false);
  };

  if (!open || !available) return null;
  return (
    <div className="install-modal" role="dialog" aria-modal="true" aria-labelledby="install-title">
      <div className="install-modal__scrim" onClick={close} />
      <div className="install-modal__card">
        <button type="button" className="install-modal__x" onClick={close} aria-label="Close"><X size={18} aria-hidden="true" /></button>
        <div className="install-modal__head">
          <img src="/brand/icon-192.png" alt="" width={64} height={64} />
          <div>
            <strong id="install-title">Install the {site.name} app</strong>
            <small>{site.domain} · free, no app store needed</small>
          </div>
        </div>
        {ios && !evt ? (
          <>
            <ol>
              <li><span>Tap <Share size={16} aria-label="Share" style={{ verticalAlign: -3 }} /> Share in Safari&apos;s toolbar.</span></li>
              <li><span>Choose <SquarePlus size={16} aria-hidden="true" style={{ verticalAlign: -3 }} /> Add to Home Screen.</span></li>
              <li><span>Tap Add. The app opens from your home screen.</span></li>
            </ol>
            <div className="install-modal__actions"><button type="button" className="btn btn--red" onClick={close}>Got it</button></div>
          </>
        ) : (
          <>
            <ul>
              <li><Zap size={18} aria-hidden="true" /> Opens instantly from your home screen</li>
              <li><WifiOff size={18} aria-hidden="true" /> Pages you have visited work offline</li>
              <li><Check size={18} aria-hidden="true" /> One tap to call or WhatsApp our team</li>
            </ul>
            <div className="install-modal__actions">
              <button type="button" className="btn btn--ghost" onClick={close}>Not now</button>
              <button type="button" className="btn btn--red" onClick={install}><Download size={18} aria-hidden="true" /> Install</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
