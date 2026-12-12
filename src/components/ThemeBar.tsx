"use client";

import { useEffect, useState } from "react";
import { Palette, X } from "lucide-react";
import { THEMES, DEMO_BANNERS, type ThemeKey } from "@/lib/themes";

type Banner = { text: string; link?: string; label?: string } | null;
declare global { interface Window { __UJJ_THEME?: { theme?: string; banner?: Banner } } }

const DEMO = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

const currentTheme = (): ThemeKey => (document.documentElement.getAttribute("data-theme") as ThemeKey) || "red";

function syncMeta(t: ThemeKey) {
  const c = THEMES.find((x) => x.key === t)?.color ?? "#d7151f";
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", c));
}

/** Announcement bar plus festival decorations. The admin sets both; the preview copy also gets a theme picker. */
export function ThemeBar() {
  const [theme, setTheme] = useState<ThemeKey>("red");
  const [banner, setBanner] = useState<Banner>(null);
  const [hidden, setHidden] = useState(false);
  const [pick, setPick] = useState(false);

  useEffect(() => {
    const t = currentTheme();
    setTheme(t);
    syncMeta(t);
    const b = window.__UJJ_THEME?.banner;
    if (b?.text) setBanner(b);
    else if (DEMO && DEMO_BANNERS[t]) setBanner({ text: DEMO_BANNERS[t]!, label: "Talk to us", link: "/contact/" });
    try { setHidden(sessionStorage.getItem("ujj-banner-x") === (b?.text ?? t)); } catch {}
  }, []);

  const choose = (t: ThemeKey) => {
    document.documentElement.setAttribute("data-theme", t);
    try { sessionStorage.setItem("ujj-theme", t); } catch {}
    setTheme(t);
    syncMeta(t);
    if (!window.__UJJ_THEME?.banner) setBanner(DEMO_BANNERS[t] ? { text: DEMO_BANNERS[t]!, label: "Talk to us", link: "/contact/" } : null);
    setHidden(false);
  };

  const close = () => {
    setHidden(true);
    try { sessionStorage.setItem("ujj-banner-x", banner?.text ?? theme); } catch {}
  };

  return (
    <>
      {banner && !hidden && (
        <div className="tbar" role="region" aria-label="Announcement">
          <div className="container tbar__in">
            <p>{banner.text}</p>
            {banner.link && <a className="tbar__cta" href={banner.link}>{banner.label || "Learn more"}</a>}
            <button type="button" className="tbar__x" onClick={close} aria-label="Hide announcement"><X size={16} /></button>
          </div>
        </div>
      )}
      <div className="theme-fx" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      {DEMO && (
        <div className={`tpick${pick ? " is-open" : ""}`}>
          <button type="button" className="tpick__btn" onClick={() => setPick((v) => !v)} aria-expanded={pick} aria-controls="tpick-list"><Palette size={18} /><span>Preview themes</span></button>
          <div className="tpick__list" id="tpick-list" role="radiogroup" aria-label="Website theme preview">
            <p>In the live site, the admin picks the theme under Appearance.</p>
            {THEMES.map((t) => (
              <button key={t.key} type="button" role="radio" aria-checked={theme === t.key} className="tpick__opt" onClick={() => choose(t.key)}>
                <span style={{ background: t.color }} />{t.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
