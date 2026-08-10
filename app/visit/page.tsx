import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SmartForm } from "@/components/Form";
import { Section } from "@/components/Section";
import { VideoGrid } from "@/components/VideoGrid";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Plan Your Visit', 'Know what to expect on your first Sunday at FPC Wichita: service times, location, translations, children, and a real service preview.', "/visit");

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan Your Visit"
        title="Your first Sunday should feel familiar before you arrive."
        text="Service times, location, languages, children’s ministry, a real service preview, and a simple way to ask questions before Sunday."
      >
        <div className="page-hero-actions" data-reveal><a className="button button-fire" href="#plan-form">Tell us you’re coming</a><a className="button button-quiet-light" href={site.directionsUrl}>Get directions ↗</a></div>
      </PageHero>

      <section className="visit-overview-v2">
        <div className="page-wrap visit-overview-grid">
          <article data-reveal><span className="micro-label">Sunday morning</span><strong>10:00 AM</strong><p>Primary Sunday morning worship service.</p></article>
          <article data-reveal><span className="micro-label">Sunday evening</span><strong>6:00 PM</strong><p>Sunday evening worship service.</p></article>
          <article data-reveal><span className="micro-label">Wednesday</span><strong>7:00 PM</strong><p>Midweek service at the MacArthur campus.</p></article>
          <article data-reveal><span className="micro-label">Translation</span><strong>ES + FR</strong><p>In-service Spanish and French translation is currently listed by FPC.</p></article>
        </div>
      </section>

      <section className="visit-arrival-v2">
        <div className="page-wrap visit-arrival-grid">
          <div className="visit-arrival-image" data-reveal>
            <Image src="/images/fpc-campus-social.jpg" alt="FPC Wichita campus at 1755 E MacArthur Road" fill sizes="(max-width:900px) 100vw, 48vw" />
            <div className="visit-address-chip"><span>1755</span><p>E MacArthur Rd<br />Wichita, KS 67216</p></div>
          </div>
          <div className="visit-arrival-copy" data-reveal>
            <p className="eyebrow">Arriving</p>
            <h2>One address. No guessing.</h2>
            <p>FPC is located at 1755 E MacArthur Road in Wichita, near the corner of Hydraulic and MacArthur. Use the directions link below and arrive with enough time to get settled before service.</p>
            <p>FPC’s current “What to expect” information emphasizes friendliness, directions from ushers, and information tables/screens once you arrive. You do not have to register to attend.</p>
            <div className="inline-actions"><a href={site.directionsUrl}>Open directions ↗</a><a href={`tel:${site.phone}`}>Call {site.phone}</a></div>
          </div>
        </div>
      </section>

      <Section id="kids" eyebrow="Families" title="Bring the kids. We’ll help you find the right place.">
        <div className="visit-family-grid">
          <div data-reveal><p className="large-copy">FPC’s current visitor information lists Nursery, Sunday School, and Teen Outreach; current public channels also feature Kids Klub, Little Praisers, and Kingdom Kids Sunday School.</p></div>
          <div className="visit-family-list" data-reveal><span>Nursery</span><span>Sunday School</span><span>Teen Outreach</span><span>FPC Kids ministries</span><p>Tell us your children’s ages in the visitor form and the church can help you connect with the appropriate current option.</p></div>
        </div>
      </Section>

      <section className="visit-service-preview-v2">
        <div className="page-wrap">
          <div className="split-heading light" data-reveal><div><p className="eyebrow">See the room first</p><h2>You can watch before you walk in.</h2></div><p>A real service is more useful than generic “what to expect” copy. See worship, preaching, and the congregation on FPC’s official channel.</p></div>
          <VideoGrid limit={2} />
        </div>
      </section>

      <section className="visit-map-v2">
        <iframe src={site.mapEmbedUrl} title="Map to First Pentecostal Church of Wichita" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <div className="visit-map-card"><span className="micro-label">FPC Wichita</span><h2>1755 E MacArthur Rd</h2><p>Wichita, KS 67216</p><a className="button button-light" href={site.directionsUrl}>Get directions ↗</a></div>
      </section>

      <Section id="plan-form" eyebrow="Let us know" title="Planning to come?" className="visit-form-v2">
        <div className="form-layout">
          <div data-reveal><p className="large-copy">You do not have to register to attend. This form simply gives FPC a chance to answer questions and help make your first Sunday easier.</p><p>Need help with children, language, accessibility, or anything else? Put it in the notes.</p></div>
          <div data-reveal><SmartForm kind="visit" /></div>
        </div>
      </Section>

      <section className="visit-bottom-v2"><div className="page-wrap" data-reveal><p>Still deciding?</p><h2>Watch a Sunday now. Come when you’re ready.</h2><div><Link className="button button-fire" href="/watch">Watch services</Link><Link className="text-action light-link" href="/prayer">Request prayer ↗</Link></div></div></section>
    </>
  );
}
