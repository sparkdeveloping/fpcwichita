import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SmartForm } from "@/components/Form";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { media } from "@/content/media";

export const metadata = { title: "Plan Your Visit", description: "Service times, location, language information, and visitor details for FPC Wichita." };

export default function VisitPage() {
  return <><PageHero eyebrow="Plan Your Visit" title="You don’t need to know the routine before you walk in." text="Here is what we can verify before you arrive. Anything not confirmed is marked clearly rather than guessed."/>
  <Section><div className="visit-facts"><article><span>When</span><h2>Sunday<br/>10:00 AM + 6:00 PM</h2><p>Wednesday · 7:00 PM</p></article><article><span>Where</span><h2>1755 E<br/>MacArthur Rd</h2><p>Wichita, KS 67216</p><a className="text-link" href={site.directionsUrl}>Get directions ↗</a></article><article><span>Languages</span><h2>Spanish + French</h2><p>The current FPC site states that in-service translations are available in Spanish and French.</p></article></div></Section>
  <section className="visit-photo"><Image src={media.campus.src} alt={media.campus.alt} fill sizes="100vw"/></section>
  <Section eyebrow="What to expect" title="A clear first visit."><div className="expect-grid"><div><h3>Worship + the Word</h3><p>FPC describes its guest experience around worship, warm welcome, and sound doctrine. The church’s online services can help you preview the atmosphere before visiting.</p></div><div><h3>Parking + entrance</h3><p>Exact visitor parking and door guidance has not been verified in the current sources. Use the main campus address and call the church office if you want specific arrival help.</p></div><div><h3>Children</h3><p>Children’s ministry availability by service has not been verified for this build. Call <a href={`tel:${site.phone}`}>{site.phone}</a> for the current Sunday arrangement.</p></div><div><h3>Accessibility</h3><p>Property accessibility details are intentionally not assumed. Tell us what you need in the form below or call the office before your visit.</p></div></div></Section>
  <Section eyebrow="Let us know" title="Planning to come?"><div className="form-layout"><div><p className="large-copy">You do not have to register to attend. This form only helps the church prepare to answer questions and welcome you well.</p></div><SmartForm kind="visit"/></div></Section></>;
}
