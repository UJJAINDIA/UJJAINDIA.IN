"use client";

import { useEffect, useRef } from "react";
import { Cloud, CodeXml, Network, ShieldCheck } from "lucide-react";

const MERIDIANS = 9;
const PARALLELS = [-60, -30, 0, 30, 60];

/**
 * The hero's 3D composition: a wireframe "meridian sphere" with floating red solids,
 * glass panels and a light particle field. Built from CSS 3D transforms and a small canvas,
 * so it costs no WebGL and degrades to a still composition on touch and reduced-motion devices.
 */
export function HeroScene() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    // Pointer-driven tilt
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => { tx = 0; ty = 0; };
    const onScroll = () => {
      const sy = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      el.style.setProperty("--sy", sy.toFixed(3));
    };

    // Particles
    const ctx = cv.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, fine ? 2 : 1.5);
    const count = fine ? 60 : 24;
    // Theme colour is read once and again only when the admin theme changes, not on every frame
    const readAccent = () => getComputedStyle(document.documentElement).getPropertyValue("--red-rgb").trim() || "215, 21, 31";
    let accent = readAccent();
    const mo = new MutationObserver(() => { accent = readAccent(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    let w = 0, h = 0;
    const pts = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), vx: (Math.random() - 0.5) * 0.0006, vy: (Math.random() - 0.5) * 0.0006 }));
    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); });
    io.observe(el);

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > 1) p.vx *= -1;
          if (p.y < 0 || p.y > 1) p.vy *= -1;
        }
        const px = p.x * w + cx * 14 * p.z;
        const py = p.y * h + cy * 14 * p.z;
        ctx.beginPath();
        ctx.arc(px, py, 0.8 + p.z * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = p.z > 0.72 ? `rgba(${accent},${0.35 + p.z * 0.4})` : `rgba(22,24,29,${0.12 + p.z * 0.2})`;
        ctx.fill();
      }
    };

    // About 30 frames a second is plenty for slow drifting dots, and halves the work
    let last = 0, settled = false;
    function loop(now: number) {
      if (!visible || document.hidden) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
      if (now - last < 32) return;
      last = now;
      const moving = Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002;
      if (moving || !settled) {
        cx += (tx - cx) * 0.12;
        cy += (ty - cy) * 0.12;
        el!.style.setProperty("--rx", `${(-cy * 10).toFixed(2)}deg`);
        el!.style.setProperty("--ry", `${(cx * 14).toFixed(2)}deg`);
        el!.style.setProperty("--px", cx.toFixed(3));
        el!.style.setProperty("--py", cy.toFixed(3));
        settled = !moving;
      }
      draw();
    }
    const onVis = () => { if (!document.hidden && visible && !raf) raf = requestAnimationFrame(loop); };
    document.addEventListener("visibilitychange", onVis);

    if (reduce) {
      draw();
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      if (fine) {
        window.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("pointerleave", onLeave);
      }
      raf = requestAnimationFrame(loop);
    }
    el.classList.add("is-live");

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={root} className="scene" aria-hidden="true">
      <canvas ref={canvas} className="scene__particles" />
      <div className="scene__stage">
        <div className="orb">
          <div className="orb__spin">
            {Array.from({ length: MERIDIANS }, (_, i) => (
              <span key={`m${i}`} className={`orb__ring${i === 0 ? " orb__ring--prime" : ""}`} style={{ transform: `rotateY(${(180 / MERIDIANS) * i}deg)` }} />
            ))}
            {PARALLELS.map((lat) => {
              const r = Math.cos((lat * Math.PI) / 180);
              return (
                <span key={`p${lat}`} className="orb__ring orb__ring--lat"
                  style={{ transform: `translateY(${(-Math.sin((lat * Math.PI) / 180) * 50).toFixed(2)}%) rotateX(90deg) scale(${r.toFixed(3)})` }} />
              );
            })}
          </div>
          <span className="orb__core" />
        </div>

        <div className="solid solid--cube solid--a"><div className="cube">{["f", "b", "l", "r", "t", "d"].map((f) => <span key={f} className={`cube__f cube__f--${f}`} />)}</div></div>
        <div className="solid solid--cube solid--b"><div className="cube">{["f", "b", "l", "r", "t", "d"].map((f) => <span key={f} className={`cube__f cube__f--${f}`} />)}</div></div>
        <div className="solid solid--ring solid--c"><span /></div>
        <div className="solid solid--bar solid--d"><span /></div>

        <div className="pane pane--cloud"><Cloud size={22} /><span>Cloud</span><i className="pane__meter"><b style={{ width: "72%" }} /></i></div>
        <div className="pane pane--ai">
          <svg viewBox="0 0 120 70" width="120" height="70">
            {[[10, 14], [10, 35], [10, 56]].flatMap(([x1, y1]) => [[60, 20], [60, 50]].map(([x2, y2]) => <line key={`${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />))}
            {[[60, 20], [60, 50]].map(([x1, y1]) => <line key={`o${y1}`} x1={x1} y1={y1} x2={110} y2={35} />)}
            {[[10, 14], [10, 35], [10, 56], [60, 20], [60, 50]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />)}
            <circle cx="110" cy="35" r="6" className="hot" />
          </svg>
          <span><Network size={16} /> Neural model</span>
        </div>
        <div className="pane pane--code">
          <CodeXml size={20} />
          <code><b>deploy</b>(platform)</code>
        </div>
        <div className="pane pane--sec"><ShieldCheck size={18} /><span>Secure</span></div>
      </div>
    </div>
  );
}
