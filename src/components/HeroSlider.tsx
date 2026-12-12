"use client";

import Link from "@/components/AppLink";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HeroScene } from "./HeroScene";
import { Magnetic } from "./Magnetic";
import { Split } from "./Split";
import { Icon, type IconName } from "./Icon";
import { ArtAI, ArtApps, ArtCloud, ArtErp } from "./SlideArt";

type Slide = {
  key: string;
  tab: string;
  tag: string;
  title: string;
  lede: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  chips: { icon: IconName; label: string }[];
};

const slides: Slide[] = [
  {
    key: "digital",
    tab: "Digital solutions",
    tag: "Engineering Tomorrow. Building Digital Excellence.",
    title: "Transforming Ideas Into Powerful Digital Solutions.",
    lede: "We engineer intelligent software, scalable digital platforms and next-generation technology solutions that help businesses innovate, automate and grow.",
    primary: { label: "Explore our services", href: "/services" },
    secondary: { label: "Start your project", href: "/contact?intent=project#enquiry" },
    chips: [{ icon: "code", label: "Custom software" }, { icon: "cloud", label: "Cloud native" }, { icon: "shield", label: "Secure by design" }],
  },
  {
    key: "ai",
    tab: "AI and automation",
    tag: "Artificial intelligence",
    title: "Put AI to work on the tasks that slow your team down.",
    lede: "Chat assistants, document understanding, forecasting and workflow automation, connected to the systems you already run and measured against real business numbers.",
    primary: { label: "See AI services", href: "/services/ai-machine-learning" },
    secondary: { label: "Plan an AI pilot", href: "/contact?intent=project#enquiry" },
    chips: [{ icon: "bot", label: "AI assistants" }, { icon: "workflow", label: "Automation" }, { icon: "chart", label: "Forecasting" }],
  },
  {
    key: "apps",
    tab: "Web and mobile",
    tag: "Web and mobile development",
    title: "Apps your customers open every day, on every screen.",
    lede: "Fast websites, Android and iOS apps and customer portals, designed together so the experience stays consistent from the first tap to the checkout.",
    primary: { label: "Mobile app development", href: "/services/mobile-app-development" },
    secondary: { label: "View our work", href: "/portfolio" },
    chips: [{ icon: "smartphone", label: "Android and iOS" }, { icon: "globe", label: "Web platforms" }, { icon: "pen", label: "UI and UX" }],
  },
  {
    key: "cloud",
    tab: "Cloud and DevOps",
    tag: "Cloud, DevOps and security",
    title: "Infrastructure that scales on launch day and stays up after it.",
    lede: "Cloud migration, CI/CD pipelines, monitoring and security hardening on AWS, Azure and Google Cloud, so releases are routine instead of risky.",
    primary: { label: "Cloud solutions", href: "/services/cloud-computing" },
    secondary: { label: "Book a cloud review", href: "/contact?intent=consultation#enquiry" },
    chips: [{ icon: "cloud", label: "AWS, Azure, GCP" }, { icon: "zap", label: "CI/CD" }, { icon: "shield", label: "Security" }],
  },
  {
    key: "erp",
    tab: "ERP, CRM and SaaS",
    tag: "Business systems",
    title: "Run sales, stock, finance and people from one system.",
    lede: "ERP, CRM, HRM, POS and SaaS platforms shaped around how your business actually works, with dashboards that show what is happening today.",
    primary: { label: "Explore solutions", href: "/solutions" },
    secondary: { label: "Request a demo", href: "/contact?intent=demo#enquiry" },
    chips: [{ icon: "boxes", label: "ERP" }, { icon: "users", label: "CRM and HRM" }, { icon: "receipt", label: "POS and billing" }],
  },
];

const DURATION = 7000;

const arts: Record<string, () => React.ReactElement> = { ai: ArtAI, apps: ArtApps, cloud: ArtCloud, erp: ArtErp };

export function HeroSlider() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<number | null>(null);
  const [cycle, setCycle] = useState(0);

  const go = useCallback((n: number) => {
    setIdx((n + slides.length) % slides.length);
    setCycle((c) => c + 1);
  }, []);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(m.matches);
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const vis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);

  const [hover, setHover] = useState(false);
  // Autoplay starts once the visitor engages with the page (moves, scrolls, touches or types).
  // The first slide then stays steady while the page loads, which keeps loading smooth.
  const [engaged, setEngaged] = useState(false);
  useEffect(() => {
    const on = () => setEngaged(true);
    const evs = ["pointermove", "scroll", "touchstart", "keydown", "wheel"] as const;
    evs.forEach((ev) => window.addEventListener(ev, on, { once: true, passive: true }));
    return () => evs.forEach((ev) => window.removeEventListener(ev, on));
  }, []);
  const running = engaged && !paused && !userPaused && !reduce && !hover;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(idx + 1), DURATION);
    return () => clearTimeout(t);
  }, [running, idx, cycle, go]);


  return (
    <section
      ref={root}
      className={`hero hslider${running ? " is-live" : ""}`}
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setCycle((c) => c + 1); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(idx + 1);
        if (e.key === "ArrowLeft") go(idx - 1);
      }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}
      style={{ ["--dur" as string]: `${DURATION}ms` }}
    >
      <div className="hslider__bg" aria-hidden="true" data-slide={slides[idx].key} />
      <div className="hslider__track">
        {slides.map((s, i) => {
          const Art = arts[s.key];
          const active = i === idx;
          return (
            <div
              key={s.key}
              className={`hslide hslide--${s.key}${active ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.tab}`}
              aria-hidden={!active}
              inert={!active}
            >
              <div className="container hero__grid">
                <div className="hero__copy">
                  <p className="hero__tag">{s.tag}</p>
                  {i === 0 ? (
                    <Split as="h1" id="hero-title" className="hero__title" text={s.title} />
                  ) : (
                    <h2 className="hero__title">{s.title}</h2>
                  )}
                  <p className="hero__lede">{s.lede}</p>
                  <ul className="hslide__chips">
                    {s.chips.map((c) => <li key={c.label}><Icon name={c.icon} size={16} />{c.label}</li>)}
                  </ul>
                  <div className="btn-row">
                    <Magnetic><Link href={s.primary.href} className="btn btn--red btn--lg">{s.primary.label}</Link></Magnetic>
                    <Link href={s.secondary.href} className="btn btn--ghost btn--lg">{s.secondary.label}</Link>
                  </div>
                </div>
                <div className="hslide__art">{Art ? <Art /> : <HeroScene />}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="container hslider__nav">
        <div className="hslider__tabs" role="tablist" aria-label="Choose a slide">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`hslider__tab${i === idx ? " is-active" : ""}`}
              onClick={() => go(i)}
            >
              <span className="hslider__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="hslider__label">{s.tab}</span>
              <span className="hslider__bar"><span key={i === idx ? cycle : undefined} /></span>
            </button>
          ))}
        </div>
        <div className="hslider__ctrl">
          <button type="button" className="hslider__btn" onClick={() => setUserPaused((v) => !v)} aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}>
            {userPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
          <button type="button" className="hslider__btn" onClick={() => go(idx - 1)} aria-label="Previous slide"><ChevronLeft size={18} aria-hidden="true" /></button>
          <button type="button" className="hslider__btn" onClick={() => go(idx + 1)} aria-label="Next slide"><ChevronRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
