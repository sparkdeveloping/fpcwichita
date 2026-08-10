import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { MinistryGrid } from "@/components/MinistryGrid";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Connect', 'Find a next step at FPC Wichita: children, teenagers, adults, Bible study, prayer, and international ministry.', '/connect');

export default function ConnectPage() {
  return (
    <>
      <PageHero eyebrow="Connect" title="Find your place in the house." text="Start with your season of life, your spiritual next step, or simply the thing you need right now." />
      <Section eyebrow="Current pathways" title="People before programs.">
        <div className="connect-intro" data-reveal><p className="large-copy">FPC’s current public channels show an active ministry life across generations—children, teenagers, adults, international ministry, Bible study, and prayer.</p><p>Schedules for one-off activities change, so the church app and social channels remain the fastest place for current announcements.</p></div>
        <MinistryGrid />
      </Section>
      <section className="connect-growth-band"><div className="page-wrap connect-growth-grid"><div data-reveal><p className="eyebrow">Spiritual growth</p><h2>Start with the Word.</h2></div><div data-reveal><p>FPC offers free Home Bible Studies in the Greater Wichita area and maintains a library of Bible teaching through its website and YouTube channel.</p><div className="inline-actions"><Link className="button button-light" href="/bible-study">Request a Bible Study</Link><a href="https://www.fpcwichita.org/online-bible-study.html">Online Bible Study ↗</a></div></div></div></section>
      <Section eyebrow="Stay current" title="Events and announcements move fast.">
        <div className="app-connection-card" data-reveal><div><h3>FPC Wichita app</h3><p>Upcoming events, giving, Bible reading, registrations, announcements, notifications, and media.</p></div><div><a href={site.app.apple}>App Store ↗</a><a href={site.app.google}>Google Play ↗</a></div></div>
      </Section>
      <section className="connect-final"><div className="page-wrap" data-reveal><p className="eyebrow">Not sure where you fit?</p><h2>Ask a person.</h2><p>Call the church office or send a message. A directory should never be the only way to find your next step.</p><div className="inline-actions"><Link className="button button-fire" href="/contact">Contact FPC</Link><a href={`tel:${site.phone}`}>{site.phone}</a></div></div></section>
    </>
  );
}
