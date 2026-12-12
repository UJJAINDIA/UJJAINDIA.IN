import { Icon, type IconName } from "@/components/Icon";
import { getIndustry } from "@/data/industries";

const catIcon: Record<string, IconName> = {
  "Website Development": "globe",
  "Mobile App Development": "smartphone",
  "Artificial Intelligence": "brain",
  "Industry Guides": "building",
  "Software Development": "code",
  "Cloud Computing": "cloud",
  "Business Automation": "workflow",
  "Technology Trends": "sparkles",
  "Digital Transformation": "layers",
};

const hash = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

/** Generated article artwork: a 3D icon tile on a themed backdrop. Follows the site theme colours. */
export function BlogCover({ slug, category, industry, label, size = "card" }: { slug: string; category: string; industry?: string; label?: string; size?: "card" | "hero" | "feature" }) {
  const icon: IconName = (industry && getIndustry(industry)?.icon) || catIcon[category] || "pen";
  const h = hash(slug);
  const v = h % 4;
  const tilt = (h >> 3) % 2 ? 1 : -1;
  return (
    <div className={`bcover bcover--v${v} bcover--${size}`} style={{ ["--tilt" as string]: tilt }} aria-hidden="true">
      <span className="bcover__grid" />
      <span className="bcover__orb" />
      <span className="bcover__ring" />
      <span className="bcover__tile"><Icon name={icon} size={size === "card" ? 34 : 54} /></span>
      <span className="bcover__bar bcover__bar--a" />
      <span className="bcover__bar bcover__bar--b" />
      {label && <span className="bcover__label">{label}</span>}
    </div>
  );
}
