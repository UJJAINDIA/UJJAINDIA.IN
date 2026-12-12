import Link from "@/components/AppLink";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Icon, type IconName } from "@/components/Icon";
import { PageArt } from "@/components/PageArt";

export const metadata = pageMeta({ title: "Our team", path: "/team", description: "Meet the disciplines behind UJJAINDIA: engineering, design, cloud, AI, quality and delivery." });

const disciplines: { title: string; body: string; icon: IconName }[] = [
  { title: "Software engineering", body: "Full-stack engineers who own features from database to interface.", icon: "code" },
  { title: "Product design", body: "Researchers and designers who make complex workflows simple.", icon: "pen" },
  { title: "Cloud and DevOps", body: "Specialists who keep systems fast, secure and affordable.", icon: "cloud" },
  { title: "AI and data", body: "Engineers who turn your data into models and automation.", icon: "brain" },
  { title: "Quality assurance", body: "Testers who automate checks and catch issues before users do.", icon: "shield" },
  { title: "Delivery and support", body: "Project leads who keep timelines honest and clients informed.", icon: "headset" },
];

export default function TeamPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "About", path: "/about" }, { name: "Our team", path: "/team" }]} title="The people who build with you" lede="Every project gets a dedicated team drawn from these disciplines, led by a single point of contact. Individual profiles are coming soon."  aside={<PageArt seed="team" icon="users" labels={["Engineering", "Design", "QA"]} variant="industry" />} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container grid grid--services">
          {disciplines.map((d) => (
            <article key={d.title} className="card">
              <span className="icon3d" aria-hidden="true"><span className="icon3d__face"><Icon name={d.icon} size={24} /></span></span>
              <h2 style={{ fontSize: "1.12rem", marginTop: 22 }}>{d.title}</h2>
              <p>{d.body}</p>
            </article>
          ))}
        </div>
        <div className="container" style={{ marginTop: 40 }}>
          <Link href="/careers" className="btn btn--ghost">Join the team</Link>
        </div>
      </section>
    </>
  );
}
