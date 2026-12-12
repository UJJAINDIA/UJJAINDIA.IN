"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide motion layer:
 * - 3D tilt with light glare on cards ([data-tilt] or .card)
 * - word-by-word heading reveals (.split)
 * - scroll-linked timeline fill (.process__list)
 * All of it is skipped for reduced-motion users; tilt only runs with a fine pointer.
 */
export function Interactions() {
  const pathname = usePathname();

  useEffect(() => {
    // Pause looping animations in sections that are off screen (saves battery and keeps scrolling smooth)
    const heavy = document.querySelectorAll(".scene, .hslider, .stack3d, .part__stage, .tcube, .knot, .site-footer__ring, .marquee, .ivis, .eco, .office, [data-anim]");
    const pauser = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("anim-off", !e.isIntersecting)), { rootMargin: "120px 0px" });
    heavy.forEach((el) => pauser.observe(el));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return () => pauser.disconnect();
    const root = document.documentElement;
    root.classList.add("js-anim");

    // Heading reveals
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".split:not(.in)").forEach((el) => io.observe(el));

    // Scroll-linked timeline
    const lists = Array.from(document.querySelectorAll<HTMLElement>(".process__list"));
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const vh = window.innerHeight;
        for (const l of lists) {
          const r = l.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6)));
          l.style.setProperty("--p", p.toFixed(3));
          l.querySelectorAll<HTMLElement>(".process__step").forEach((s, i, all) => s.classList.toggle("is-lit", p >= i / Math.max(1, all.length - 1) - 0.02));
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 3D tilt
    const fine = window.matchMedia("(pointer: fine)").matches;
    let current: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tilt], .card:not(.no-tilt)");
      if (current && current !== el) reset(current);
      current = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const max = Number(el.dataset.tilt || 7);
      el.style.setProperty("--tx", `${((0.5 - y) * max).toFixed(2)}deg`);
      el.style.setProperty("--ty", `${((x - 0.5) * max).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      el.classList.add("is-tilting");
    };
    const reset = (el: HTMLElement) => {
      el.classList.remove("is-tilting");
      el.style.removeProperty("--tx");
      el.style.removeProperty("--ty");
    };
    const onLeave = () => current && (reset(current), (current = null));
    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      io.disconnect();
      pauser.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [pathname]);

  return null;
}

/** A small ring that trails the pointer and grows over interactive elements. Desktop only. */
export function Cursor() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ring = document.createElement("div");
    ring.className = "cursor";
    ring.setAttribute("aria-hidden", "true");
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    document.body.append(ring, dot);
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
      dot.style.transform = `translate(${x}px, ${y}px)`;
      const t = e.target as HTMLElement;
      ring.classList.toggle("is-hover", !!t.closest("a, button, [role=button], input, select, textarea, label, .eco__chip, .flip"));
    };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      // Stop when the ring has caught up; the next pointer move starts it again
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const down = () => ring.classList.add("is-down");
    const up = () => ring.classList.remove("is-down");
    const hide = () => { ring.style.opacity = "0"; dot.style.opacity = "0"; };
    const show = () => { ring.style.opacity = ""; dot.style.opacity = ""; };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("mouseleave", hide);
    document.addEventListener("mouseenter", show);
    return () => {
      cancelAnimationFrame(raf);
      ring.remove(); dot.remove();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("mouseenter", show);
    };
  }, []);
  return null;
}
