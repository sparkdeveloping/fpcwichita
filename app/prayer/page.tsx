import { PageHero } from "@/components/PageHero";
import { SmartForm } from "@/components/Form";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Prayer', 'Send a prayer request to First Pentecostal Church of Wichita with clear privacy options.', '/prayer');

export default function PrayerPage() {
  return (
    <>
      <PageHero eyebrow="Prayer" title="You do not have to carry it alone." text="Share a prayer request with FPC Wichita and choose how private you want the request to remain." />
      <section className="prayer-intro-v2"><div className="page-wrap prayer-intro-grid"><div data-reveal><p className="eyebrow">Prayer at FPC</p><h2>A real response, not a generic contact form.</h2></div><div data-reveal><p>FPC’s existing prayer process distinguishes private requests, prayer-room requests, and requests that may be shared more broadly with the congregation. Choose the level that fits your situation.</p></div></div></section>
      <section className="prayer-form-v2"><div className="page-wrap prayer-form-grid"><div className="prayer-privacy" data-reveal><span className="micro-label">Choose your privacy</span><article><b>Private</b><p>For the prayer team only.</p></article><article><b>Prayer room</b><p>May be shared with those participating in prayer.</p></article><article><b>Congregation</b><p>May be shared more broadly, including during church prayer.</p></article><p>If this is urgent and you prefer to speak with someone, call the church office at <a href={`tel:${site.phone}`}>{site.phone}</a>.</p></div><div data-reveal><SmartForm kind="prayer" /></div></div></section>
      <section className="prayer-bottom-v2"><div className="page-wrap" data-reveal><p className="eyebrow">Need a next step?</p><h2>Prayer can be the beginning of a conversation.</h2><a className="button button-light" href="/bible-study">Request a Home Bible Study</a></div></section>
    </>
  );
}
