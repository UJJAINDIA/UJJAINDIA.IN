import Link from "@/components/AppLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { postsForIndustry, postsForService } from "@/data/posts";
import { PostCard } from "@/components/blog/PostCard";
import { pageMeta } from "@/lib/seo";
import { industries, getIndustry } from "@/data/industries";
import { getService } from "@/data/services";
import { PageHero, SectionHead } from "@/components/PageHero";
import { IndustryVisual } from "@/components/IndustryVisual";
import { PageArt } from "@/components/PageArt";
import { FaqList } from "@/components/FaqList";
import { FeatureGrid, DeliverySteps, DetailBanner } from "@/components/DetailBlocks";
import { industryDetails } from "@/data/details/industries";
import { CheckList, ServiceCard } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => industries.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = getIndustry((await params).slug);
  if (!x) return {};
  return pageMeta({ title: `${x.title} software development`, path: `/industries/${x.slug}`, description: x.summary });
}

export default async function IndustryPage({ params }: Props) {
  const x = getIndustry((await params).slug);
  if (!x) notFound();
  const det = industryDetails[x.slug];
  const guides = [...postsForIndustry(x.slug), ...x.services.flatMap((sv) => postsForService(sv))].filter((g, i, a) => a.findIndex((y) => y.slug === g.slug) === i).slice(0, 3);
  const svcs = x.services.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
  return (
    <>
      <PageHero crumbs={[{ name: "Industries", path: "/industries" }, { name: x.title, path: `/industries/${x.slug}` }]} title={`Software for ${x.title.toLowerCase()}`} lede={x.summary} aside={<PageArt seed={x.slug} icon={x.icon} labels={det ? det.useCases.map((u) => u.title) : x.solutions} variant="industry" />} />
      <div className="container ivis-band">
        <IndustryVisual slug={x.slug} title={x.title} icon={x.icon} labels={det ? det.useCases.map((u) => u.title) : x.solutions} />
      </div>
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container detail">
          <div>
            {det && <div className="overview"><h2>Overview</h2><p>{det.overview}</p></div>}
            <h2>Challenges we hear most</h2>
            <ul className="split-list">{x.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
            <h2>What we build</h2>
            <CheckList items={x.solutions} />
            {det && (
              <>
                <h2>Where software helps most</h2>
                <FeatureGrid items={det.useCases} icons={[x.icon, "workflow", "chart"]} />
              </>
            )}
          </div>
          <aside className="detail__aside glass">
            <h2>Working in {x.title.toLowerCase()}?</h2>
            <p>Tell us about your operations and we&apos;ll suggest where software can help first.</p>
            <Link href="/contact?intent=project#enquiry" className="btn btn--red">Start a conversation</Link>
          </aside>
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <SectionHead title="How a project runs" lede={`Our approach for ${x.title.toLowerCase()} businesses, from first call to go-live.`} />
          <DeliverySteps />
        </div>
      </section>
      {det && (
        <section className="section">
          <div className="container hfaq">
            <div><SectionHead title={`${x.title} software: FAQs`} /></div>
            <FaqList items={det.faqs} />
          </div>
        </section>
      )}
      <DetailBanner title={`Software built for ${x.title.toLowerCase()}`} text="Share how your operations run today. We'll suggest where software can save the most time first." chips={x.challenges.slice(0, 3).map((c) => c.split(" ").slice(0, 4).join(" "))} cta="Start a conversation" href="/contact?intent=project#enquiry" />
      <section className="section section--mist">
        <div className="container">
          <SectionHead title="Relevant services" />
          <div className="related">{svcs.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>
      {guides.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead title={`${x.title} guides`} lede="Practical articles from our team." action={<Link href="/insights" className="text-link" style={{ marginTop: 0 }}>All articles</Link>} />
            <div className="grid grid--posts">{guides.map((g) => <PostCard key={g.slug} p={g} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
