"use client";

import Link from "@/components/AppLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { nav, site, tel, whatsappLink } from "@/data/site";
import { WhatsAppGlyph } from "./Floating";
import { InstallButton } from "./Pwa";
import type { IconName } from "./Icon";
import { services, serviceGroups } from "@/data/services";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { Magnetic } from "./Magnetic";

type MegaKey = "services" | "solutions" | "industries";

const navIcons: Record<string, IconName> = {
  "/": "sparkles", "/about": "users", "/services": "layers", "/solutions": "boxes", "/industries": "building",
  "/technologies": "cpu", "/portfolio": "briefcase", "/insights": "pen", "/contact": "headset",
};

function MegaPanel({ kind, onNavigate }: { kind: MegaKey; onNavigate: () => void }) {
  if (kind === "services") {
    return (
      <div className="mega__inner mega__inner--services">
        {serviceGroups.map((g) => (
          <div key={g}>
            <p className="mega__group">{g}</p>
            <ul>
              {services.filter((s) => s.group === g).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} onClick={onNavigate} className="mega__link">
                    <Icon name={s.icon} size={18} />
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link href="/services" onClick={onNavigate} className="mega__all">See all 18 services</Link>
      </div>
    );
  }
  if (kind === "solutions") {
    return (
      <div className="mega__inner mega__inner--solutions">
        <ul className="mega__cols">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}`} onClick={onNavigate} className="mega__link mega__link--rich">
                <Icon name={s.icon} size={18} />
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.summary}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/solutions" onClick={onNavigate} className="mega__all">Compare all solutions</Link>
      </div>
    );
  }
  return (
    <div className="mega__inner mega__inner--industries">
      <ul className="mega__cols mega__cols--5">
        {industries.map((s) => (
          <li key={s.slug}>
            <Link href={`/industries/${s.slug}`} onClick={onNavigate} className="mega__link">
              <Icon name={s.icon} size={18} />
              <span>{s.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/industries" onClick={onNavigate} className="mega__all">See every industry we serve</Link>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MegaKey | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState<MegaKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState<{ x: number; w: number; on: boolean }>({ x: 0, w: 0, on: false });
  const progressRef = useRef<HTMLSpanElement>(null);

  const moveTo = (el: HTMLElement | null) => {
    const bar = barRef.current;
    if (!el || !bar) return setInd((v) => ({ ...v, on: false }));
    const a = el.getBoundingClientRect();
    const b = bar.getBoundingClientRect();
    setInd({ x: a.left - b.left, w: a.width, on: true });
  };
  const toActive = () => moveTo(listRef.current?.querySelector<HTMLElement>("li.is-current") ?? null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wa = whatsappLink();
  useEffect(() => {
    const close = () => setDrawer(false);
    window.addEventListener("ujj:overlay-open", close);
    return () => window.removeEventListener("ujj:overlay-open", close);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The header shrinks when scrolled (smaller logo), which shifts the nav links: keep the pill under the current link.
  useEffect(() => {
    const t1 = setTimeout(toActive, 30);
    const t2 = setTimeout(toActive, 560);
    const bar = barRef.current;
    const ro = bar ? new ResizeObserver(() => toActive()) : null;
    const logo = bar?.querySelector(".logo__img");
    if (ro && listRef.current) ro.observe(listRef.current);
    if (ro && logo) ro.observe(logo);
    return () => { clearTimeout(t1); clearTimeout(t2); ro?.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrolled]);

  useEffect(() => {
    setOpen(null);
    setDrawer(false);
    const t = setTimeout(toActive, 50);
    window.addEventListener("resize", toActive);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", toActive);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    if (drawer) {
      const cur = nav.find((n) => n.mega && pathname.startsWith(n.href));
      setExpanded(cur?.mega ?? null);
    }
    if (drawer) drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setDrawer(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const enter = (k: MegaKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " has-mega" : ""}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="site-header__shell container">
      <div className="site-header__bar" ref={barRef}>
        <span className={`nav-indicator${ind.on ? " is-on" : ""}`} aria-hidden="true" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} />
        <Logo />
        <nav aria-label="Main" className="primary-nav">
          <ul ref={listRef} onMouseLeave={toActive}>
            {nav.map((item) =>
              item.mega ? (
                <li key={item.href} className={isActive(item.href) ? "is-current" : undefined} onMouseEnter={(e) => { enter(item.mega!); moveTo(e.currentTarget); }} onMouseLeave={leave}>
                  <div className="primary-nav__split">
                    <Link href={item.href} className={isActive(item.href) ? "is-active" : undefined}>{item.label}</Link>
                    <button
                      type="button"
                      className="primary-nav__toggle"
                      aria-expanded={open === item.mega}
                      aria-controls={`mega-${item.mega}`}
                      aria-label={`Show ${item.label.toLowerCase()} menu`}
                      onClick={() => setOpen(open === item.mega ? null : item.mega!)}
                    >
                      <ChevronDown size={14} aria-hidden="true" />
                    </button>
                  </div>
                  <div
                    id={`mega-${item.mega}`}
                    className={`mega${open === item.mega ? " is-open" : ""}`}
                    hidden={open !== item.mega}
                  >
                    <div className="mega__layout">
                      <MegaPanel kind={item.mega} onNavigate={() => setOpen(null)} />
                      <aside className="mega__feature">
                        <span className="mega__orb" aria-hidden="true"><i /><i /><i /></span>
                        <strong>Not sure where to start?</strong>
                        <p>Tell us the problem. A senior engineer will suggest the right approach within one business day.</p>
                        <Link href="/contact?intent=project#enquiry" className="btn btn--white btn--sm" onClick={() => setOpen(null)}>Start a project</Link>
                      </aside>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href} className={isActive(item.href) ? "is-current" : undefined} onMouseEnter={(e) => moveTo(e.currentTarget)}>
                  <Link href={item.href} className={isActive(item.href) ? "is-active" : undefined}>{item.label}</Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="site-header__actions">
          <Link href="/contact?intent=quote#enquiry" className="btn btn--ghost btn--sm">Get a quote</Link>
          <Magnetic>
            <Link href="/contact#enquiry" data-enquiry="project" className="btn btn--red btn--sm">Let&apos;s talk</Link>
          </Magnetic>
          <button
            type="button"
            className="hamburger"
            aria-label="Open menu"
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            onClick={() => setDrawer(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
        <span className="site-header__progress" aria-hidden="true"><span ref={progressRef} /></span>
      </div>
      </div>
    </header>

      <div className={`drawer-scrim${drawer ? " is-open" : ""}`} onClick={() => setDrawer(false)} aria-hidden="true" />
      <div
        id="mobile-drawer"
        ref={drawerRef}
        className={`drawer${drawer ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!drawer}
      >
        <div className="drawer__top">
          <span className="drawer__glow" aria-hidden="true" />
          <Logo onClick={() => setDrawer(false)} />
          <button type="button" className="hamburger" aria-label="Close menu" onClick={() => setDrawer(false)}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <p className="drawer__eyebrow">Menu</p>
        <ul className="drawer__list">
          {nav.map((item, idx) => {
            const active = isActive(item.href);
            const glyph = navIcons[item.href] ?? "compass";
            return (
              <li key={item.href} style={{ ["--i" as string]: idx }} className={active ? "is-current" : undefined}>
                {item.mega ? (
                  <>
                    <button
                      type="button"
                      className="drawer__item"
                      aria-expanded={expanded === item.mega}
                      aria-controls={`drawer-${item.mega}`}
                      onClick={() => setExpanded(expanded === item.mega ? null : item.mega!)}
                    >
                      <span className="drawer__ico"><Icon name={glyph} size={18} /></span>
                      <span className="drawer__label">{item.label}</span>
                      <span className="drawer__count">{item.mega === "services" ? services.length : item.mega === "solutions" ? solutions.length : industries.length}</span>
                      <ChevronDown className="drawer__chev" size={18} aria-hidden="true" />
                    </button>
                    <div id={`drawer-${item.mega}`} className={`drawer__panel${expanded === item.mega ? " is-open" : ""}`}>
                      <div className="drawer__panel-inner" inert={expanded !== item.mega}>
                        <ul className={`drawer__sub${item.mega === "industries" ? " drawer__sub--grid" : ""}`}>
                          {(item.mega === "services" ? services : item.mega === "solutions" ? solutions : industries).map((x) => (
                            <li key={x.slug}>
                              <Link href={`${item.href}/${x.slug}`} className={pathname === `${item.href}/${x.slug}` ? "is-active" : undefined}>
                                <Icon name={x.icon} size={16} />
                                <span>{x.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link href={item.href} className="drawer__all">View all {item.label.toLowerCase()}</Link>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link href={item.href} className="drawer__item" aria-current={active ? "page" : undefined}>
                    <span className="drawer__ico"><Icon name={glyph} size={18} /></span>
                    <span className="drawer__label">{item.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <div className="drawer__quick">
          <a href={tel(site.phones[0])} className="drawer__q"><Phone size={18} aria-hidden="true" /><span>Call</span></a>
          {wa && <a href={wa} className="drawer__q drawer__q--wa" target="_blank" rel="noopener noreferrer"><WhatsAppGlyph /><span>WhatsApp</span></a>}
          <a href={`mailto:${site.email}`} className="drawer__q"><Mail size={18} aria-hidden="true" /><span>Email</span></a>
        </div>
        <div className="drawer__card">
          <strong>Have a project in mind?</strong>
          <p>Talk to a senior engineer. We reply within one business day.</p>
          <div className="drawer__actions">
            <Link href="/contact?intent=quote#enquiry" className="btn btn--white btn--sm">Get a quote</Link>
            <Link href="/contact#enquiry" data-enquiry="project" className="btn btn--outline-light btn--sm">Let&apos;s talk</Link>
          </div>
        </div>
        <InstallButton className="install-pill drawer__install" label="Install the UJJAINDIA app" />
        <address className="drawer__addr">
          <MapPin size={16} aria-hidden="true" />
          <span>{site.address}</span>
        </address>
      </div>
    </>
  );
}
