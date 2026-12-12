import Link from "@/components/AppLink";
import type { Feature } from "@/data/details/services";
import { process } from "@/data/company";
import { Icon3D, type IconName } from "./Icon";
import { Reveal } from "./Reveal";

export function FeatureGrid({ items, icons }: { items: Feature[]; icons?: IconName[] }) {
  return (
    <ul className="dfeat">
      {items.map((f, i) => (
        <Reveal as="li" key={f.title} delay={i * 60} className="dfeat__item">
          {icons?.[i] ? <Icon3D name={icons[i]} size="sm" /> : <span className="dfeat__n">{String(i + 1).padStart(2, "0")}</span>}
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </Reveal>
      ))}
    </ul>
  );
}

/** A compact four-stage view of our delivery process. */
export function DeliverySteps() {
  const picks = [process[0], process[1], process[3], process[5]];
  return (
    <ol className="dsteps">
      {picks.map((p, i) => (
        <li key={p.title}>
          <span>{i + 1}</span>
          <strong>{p.title}</strong>
          <p>{p.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function DetailBanner({ title, text, chips, cta = "Get a free consultation", href = "/contact?intent=consultation#enquiry" }: { title: string; text: string; chips?: string[]; cta?: string; href?: string }) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="dbanner">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
            {chips && chips.length > 0 && <ul>{chips.map((c) => <li key={c}>{c}</li>)}</ul>}
          </div>
          <div className="btn-row">
            <Link href={href} className="btn btn--red">{cta}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
