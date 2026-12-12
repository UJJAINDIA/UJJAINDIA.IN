"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HeroScene } from "./HeroScene";
import { Magnetic } from "./Magnetic";
import { Split } from "./Split";
import { Icon, type IconName } from "./Icon";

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

function ArtAI() {
  const nodes = [[60, 70], [60, 160], [60, 250], [180, 50], [180, 130], [180, 210], [180, 290], [300, 100], [300, 200], [400, 150]];
  const edges: [number, number][] = [];
  [0, 1, 2].forEach((a) => [3, 4, 5, 6].forEach((b) => edges.push([a, b])));
  [3, 4, 5, 6].forEach((a) => [7, 8].forEach((b) => edges.push([a, b])));
  edges.push([7, 9], [8, 9]);
  return (
    <div className="sart sart--ai" aria-hidden="true">
      <div className="sart__plate">
        <svg viewBox="0 0 460 340" className="sart__net">
          {edges.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} style={{ ["--d" as string]: `${(i % 7) * 0.35}s` }} />
          ))}
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 9 ? 16 : 9} className={i === 9 ? "is-out" : undefined} style={{ ["--d" as string]: `${i * 0.2}s` }} />
          ))}
        </svg>
      </div>
      <div className="sart__chat">
        <p className="sart__bubble sart__bubble--in">Which invoices are overdue this week?</p>
        <p className="sart__bubble sart__bubble--out">14 invoices, ₹6.2L in total. Reminders are drafted and ready to send.</p>
      </div>
      <span className="sart__cube" />
    </div>
  );
}

function ArtApps() {
  return (
    <div className="sart sart--apps" aria-hidden="true">
      <div className="sart__browser">
        <div className="sart__bar"><i /><i /><i /><span /></div>
        <div className="sart__page">
          <span className="sart__hero" />
          <span className="sart__row"><i /><i /><i /></span>
          <span className="sart__line" /><span className="sart__line sart__line--s" />
        </div>
      </div>
      <div className="sart__phone">
        <span className="sart__notch" />
        <span className="sart__card sart__card--red" />
        <span className="sart__card" />
        <span className="sart__card" />
        <span className="sart__tabbar"><i /><i /><i /><i /></span>
      </div>
      <span className="sart__ring" />
    </div>
  );
}

function ArtCloud() {
  return (
    <div className="sart sart--cloud" aria-hidden="true">
      <div className="sart__iso">
        {[0, 1, 2].map((i) => (
          <div key={i} className="sart__server" style={{ ["--z" as string]: i }}>
            <span className="sart__face sart__face--top" />
            <span className="sart__face sart__face--front"><i /><i /><i /></span>
            <span className="sart__face sart__face--side" />
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 120" className="sart__cloudsvg"><path d="M50 100h105a35 35 0 0 0 0-70 48 48 0 0 0-91 8 31 31 0 0 0-14 62z" /></svg>
      <div className="sart__pipe">
        {["Build", "Test", "Deploy"].map((s, i) => <span key={s} style={{ ["--d" as string]: `${i * 0.6}s` }}>{s}</span>)}
      </div>
    </div>
  );
}

function ArtErp() {
  const bars = [42, 64, 50, 78, 58, 90, 72];
  return (
    <div className="sart sart--erp" aria-hidden="true">
      <div className="sart__dash">
        <div className="sart__kpis">
          <span><small>Revenue</small><b>₹48.6L</b></span>
          <span><small>Orders</small><b>1,284</b></span>
          <span><small>Stock alerts</small><b className="is-red">7</b></span>
        </div>
        <div className="sart__bars">
          {bars.map((h, i) => <i key={i} style={{ ["--h" as string]: `${h}%`, ["--d" as string]: `${i * 70}ms` }} />)}
        </div>
      </div>
      <div className="sart__donut"><svg viewBox="0 0 42 42"><circle r="15.9" cx="21" cy="21" /><circle r="15.9" cx="21" cy="21" className="is-val" /></svg><b>72%</b></div>
      <div className="sart__list"><span /><span /><span /></div>
    </div>
  );
}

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
  const running = !paused && !userPaused && !reduce && !hover;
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
