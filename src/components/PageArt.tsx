import { Icon, type IconName } from "./Icon";

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/**
 * A unique 3D illustration for each detail page. The layout of solids, the ring tilt and the
 * floating labels are derived from the page slug, so no two pages share the same picture.
 */
export function PageArt({ seed, icon, labels, variant = "service" }: { seed: string; icon: IconName; labels: string[]; variant?: "service" | "industry" | "solution" }) {
  const r = hash(seed);
  const ring = { x: 55 + r() * 20, z: -25 + r() * 50 };
  const solids = Array.from({ length: 4 }, (_, i) => ({
    kind: (["cube", "ball", "bar", "cube"] as const)[(i + Math.floor(r() * 3)) % 4],
    x: [8, 78, 14, 72][i] + r() * 10,
    y: [10, 8, 72, 70][i] + r() * 10,
    s: 0.6 + r() * 0.7,
    rot: Math.round(r() * 360),
    d: (r() * 4).toFixed(2),
  }));
  const tiles = labels.slice(0, 3).map((l, i) => ({ l, x: [-6, 56, 4][i], y: [22, 40, 80][i], z: 60 + i * 30 }));
  const bars = Array.from({ length: 5 }, () => 30 + Math.round(r() * 70));
  return (
    <div className={`part part--${variant}`} aria-hidden="true">
      <div className="part__stage">
        <span className="part__floor" />
        <span className="part__ring" style={{ transform: `rotateX(${ring.x}deg) rotateZ(${ring.z}deg)` }} />
        <span className="part__ring part__ring--2" style={{ transform: `rotateX(${ring.x + 10}deg) rotateY(${ring.z + 40}deg)` }} />
        <div className="part__hero">
          <span className="part__tile"><Icon name={icon} size={64} strokeWidth={1.6} /></span>
        </div>
        {solids.map((s, i) => (
          <span key={i} className={`part__solid part__solid--${s.kind}`} style={{ left: `${s.x}%`, top: `${s.y}%`, ["--s" as string]: s.s, ["--rot" as string]: `${s.rot}deg`, animationDelay: `-${s.d}s` }} />
        ))}
        {tiles.map((t, i) => (
          <span key={t.l} className="part__label" style={{ left: `${t.x}%`, top: `${t.y}%`, transform: `translateZ(${t.z}px)`, animationDelay: `-${i * 1.3}s` }}>
            <i />{t.l}
          </span>
        ))}
        <span className="part__chart">{bars.map((b, i) => <i key={i} style={{ height: `${b}%` }} />)}</span>
      </div>
    </div>
  );
}
