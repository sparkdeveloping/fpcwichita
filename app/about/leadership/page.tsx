import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { RemoteMedia } from "@/components/RemoteMedia";
import { media } from "@/content/media";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Leadership', 'Bishop J. Marrell Cornwell and Pastor Scott Cornwell at First Pentecostal Church of Wichita.', '/about/leadership');

export default function LeadershipPage() {
  const peopleSchema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Person", name: "J. Marrell Cornwell", jobTitle: "Bishop", affiliation: { "@type": "Church", name: "First Pentecostal Church of Wichita" } },
    { "@type": "Person", name: "Scott Cornwell", jobTitle: "Pastor", affiliation: { "@type": "Church", name: "First Pentecostal Church of Wichita" } },
  ] };
  return (
    <>
      <PageHero eyebrow="Leadership" title="Serving the house. Preaching the Word." text="FPC Wichita’s current site and 2026 public service material identify Bishop J. Marrell Cornwell and Pastor Scott Cornwell in church leadership." />
      <section className="leaders-v2"><div className="page-wrap leaders-grid-v2">
        <article data-reveal><div className="leader-media"><RemoteMedia src={media.bishop.src} fallback={media.bishop.fallback} alt={media.bishop.alt} position="50% 36%" /></div><div className="leader-copy"><span className="micro-label">Bishop</span><h2>J. Marrell Cornwell</h2><p>Bishop of First Pentecostal Church of Wichita. FPC’s current public teaching archive includes extensive Bible College material and recent preaching from Bishop Cornwell.</p><a href={media.bishop.href}>Hear Bishop Cornwell preach ↗</a></div></article>
        <article data-reveal><div className="leader-media"><RemoteMedia src={media.pastor.src} fallback={media.pastor.fallback} alt={media.pastor.alt} position="50% 36%" /></div><div className="leader-copy"><span className="micro-label">Pastor</span><h2>Scott Cornwell</h2><p>Pastor of First Pentecostal Church of Wichita. Current FPC services regularly feature Pastor Scott Cornwell preaching and leading the congregation.</p><a href={media.pastor.href}>Hear Pastor Scott preach ↗</a></div></article>
      </div></section>
      <section className="leadership-final-v2"><div className="page-wrap" data-reveal><p className="eyebrow">See the church, not just a bio</p><h2>The fastest way to understand leadership is to hear the Word preached.</h2><div className="inline-actions"><Link className="button button-fire" href="/watch">Watch services</Link><Link className="text-action light-link" href="/visit">Plan a visit ↗</Link></div></div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(peopleSchema) }} />
    </>
  );
}
