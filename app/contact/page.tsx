import { PageHero } from "@/components/PageHero";
import { SmartForm } from "@/components/Form";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Contact', 'Contact First Pentecostal Church of Wichita at 1755 E MacArthur Road or send a message online.', '/contact');

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Ask the church directly." text="Questions about a first visit, children, language, accessibility, Bible Study, prayer, or church life? Reach FPC Wichita here." />
      <section className="contact-v2"><div className="page-wrap contact-grid-v2"><div className="contact-details-v2" data-reveal><span className="micro-label">Church office</span><h2>1755 E MacArthur Rd<br />Wichita, KS 67216</h2><a className="contact-phone" href={`tel:${site.phone}`}>{site.phone}</a><div className="contact-links"><a href={site.directionsUrl}>Directions ↗</a><a href={site.social.instagram}>Instagram ↗</a><a href={site.social.facebook}>Facebook ↗</a></div></div><div data-reveal><SmartForm kind="contact" /></div></div></section>
    </>
  );
}
