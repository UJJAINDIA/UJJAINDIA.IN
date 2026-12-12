import { Check } from "lucide-react";
import { Icon, type IconName } from "./Icon";
import { industryPhotos } from "@/data/industryPhotos";

const hash = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

/** Wide industry image: a photo when one exists, otherwise an illustrated 3D scene built from the industry's icon and use cases. */
export function IndustryVisual({ slug, title, icon, labels, compact = false }: { slug: string; title: string; icon: IconName; labels: string[]; compact?: boolean }) {
  const photo = industryPhotos.includes(slug);
  const h = hash(slug);
  const pts = Array.from({ length: 7 }, (_, i) => 70 - ((h >> (i * 3)) % 40) - i * 5).map((y, i) => `${i * 50},${Math.max(8, y)}`).join(" ");
  const [a, b, c] = [labels[0] ?? "Operations", labels[1] ?? "Customers", labels[2] ?? "Reports"];
  return (
    <figure className={`ivis${compact ? " ivis--compact" : ""}${photo ? " ivis--photo" : ""}`}>
      {photo ? (
        <img className="ivis__img" src={`/images/industries/${slug}.webp`} alt={`${title} business using UJJAINDIA software`} loading={compact ? "lazy" : "eager"} />
      ) : (
        <div className="ivis__scene" aria-hidden="true" style={{ ["--h" as string]: (h % 360) }}>
          <span className="ivis__floor" />
          <span className="ivis__glow" />
          <div className="ivis__stage">
            <span className="ivis__ring" />
            <span className="ivis__ring ivis__ring--2" />
            <span className="ivis__block"><span className="ivis__top" /><span className="ivis__face"><Icon name={icon} size={compact ? 34 : 60} /></span><span className="ivis__side" /></span>
          </div>
          {!compact && (
            <div className="ivis__win">
              <div className="ivis__winbar"><i /><i /><i /><span>{title} dashboard</span></div>
              <div className="ivis__kpis"><span><b /><em /></span><span><b /><em /></span><span><b /><em /></span></div>
              <svg viewBox="0 0 300 80" className="ivis__chart" preserveAspectRatio="none"><polyline points={pts} fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <div className="ivis__rows"><i /><i /><i /></div>
            </div>
          )}
          <span className="ivis__card ivis__card--a"><Check size={14} />{a}</span>
          <span className="ivis__card ivis__card--b"><Check size={14} />{b}</span>
          {!compact && <span className="ivis__card ivis__card--c"><Check size={14} />{c}</span>}
          <span className="ivis__dot ivis__dot--1" /><span className="ivis__dot ivis__dot--2" /><span className="ivis__dot ivis__dot--3" />
        </div>
      )}
      {!compact && <figcaption className="sr-only">{title}: {labels.join(", ")}</figcaption>}
    </figure>
  );
}
