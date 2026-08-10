import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { ServiceUtility } from "@/components/ServiceUtility";
import { VideoGrid } from "@/components/VideoGrid";
import { site } from "@/content/site";
import { media } from "@/content/media";
import { futureEvents } from "@/content/events";
import { getLatestVideos } from "@/lib/youtube";

export default async function Home() {
  const events = futureEvents().slice(0, 3);
  const latest = (await getLatestVideos(1))[0];
  const heroSrc = latest?.thumbnail || media.worship.src;
  const heroAlt = latest ? `Latest FPC Wichita service: ${latest.title}` : media.worship.alt;
  return <>
    <section className="home-hero">
      <Image src={heroSrc} alt={heroAlt} fill priority sizes="100vw" style={{ objectPosition: latest ? "50% 50%" : media.worship.position }} />
      <div className="hero-shade"/><div className="hero-rays" aria-hidden="true"/>
      <div className="page-wrap hero-content"><p className="eyebrow light">First Pentecostal Church · Wichita, Kansas</p><h1>COME<br/><em>EXPECTING.</em></h1><p>Worship. The Word. Prayer. A church that believes God still moves.</p><div className="hero-actions"><Link className="button button-light" href="/visit">Plan Your Visit</Link><Link className="button button-ghost-light" href="/watch">Watch Sunday</Link></div></div>
      <div className="hero-side-note"><span>Acts 2 — still alive</span><i/></div>
    </section>
    <ServiceUtility/>

    <Section eyebrow="The House" title="Conviction without distance. Welcome without compromise." className="house-section">
      <div className="house-grid"><div className="house-copy"><p className="editorial-quote">“There is room in the house of God for everybody.”</p><p>FPC Wichita is an Apostolic Pentecostal church affiliated with the UPCI. The church’s stated vision is to carry the gospel of Jesus Christ to the whole world—through a life centered on the Word, worship, prayer, discipleship, and witness.</p><div className="inline-links"><Link href="/about">Who we are →</Link><Link href="/about/beliefs">What we believe →</Link></div></div><div className="campus-frame"><Image src={media.campus.src} alt={media.campus.alt} fill sizes="(max-width: 900px) 100vw, 48vw"/><div className="circle-stamp" aria-hidden="true">FPC · WICHITA · 1755 · MACARTHUR ·</div></div></div>
    </Section>

    <section className="experience-section"><div className="experience-image"><Image src={media.worship.src} alt="" fill sizes="100vw" style={{ objectPosition: "50% 40%" }}/><div className="experience-overlay"/></div><div className="page-wrap experience-words" aria-label="Worship Word Prayer Revival"><span>WORSHIP.</span><span>WORD.</span><span>PRAYER.</span><span>REVIVAL.</span></div></section>

    <Section eyebrow="Receive" title="Come with what you’re carrying." className="receive-section">
      <div className="receive-grid"><Link href="/prayer"><span>01</span><h3>Need prayer?</h3><p>Share a request with clear privacy options.</p><b>Request Prayer ↗</b></Link><Link href="/bible-study"><span>02</span><h3>Want to study the Bible?</h3><p>Request a free Home Bible Study in the Greater Wichita area.</p><b>Request a Bible Study ↗</b></Link><Link href="/contact"><span>03</span><h3>Want to talk?</h3><p>Ask a question or reach the church office.</p><b>Contact FPC ↗</b></Link></div>
    </Section>

    <Section eyebrow="This week" title="Current, not stale." className="events-home">
      {events.length ? <div className="event-list">{events.map(e => <Link href={`/events#${e.slug}`} key={e.id}><time>{new Date(e.startAt).toLocaleDateString()}</time><h3>{e.title}</h3><span>View event ↗</span></Link>)}</div> : <div className="event-placeholder"><p>Live event data is kept separate from page code so expired events never linger here.</p><Link className="button button-dark" href="/events">View Events</Link></div>}
    </Section>

    <Section eyebrow="Watch" title="See what Sunday sounds like." className="watch-home"><VideoGrid limit={4}/><div className="section-action"><a className="text-link" href={site.social.youtube}>FPC Wichita on YouTube ↗</a></div></Section>

    <section className="mission-band"><div className="page-wrap"><p className="eyebrow light">From Wichita to the world</p><h2>The gospel was never meant to stay in the room.</h2><p>FPC’s stated vision is to carry the gospel of Jesus Christ to the whole world.</p><Link className="button button-light" href="/about">Our mission</Link></div><div className="radiating-orbit" aria-hidden="true"><i/><i/><i/><i/></div></section>

    <section className="final-invite"><div className="page-wrap"><p className="eyebrow">Sunday in Wichita</p><h2>There’s room for you in the house.</h2><div><p>{site.address.full}<br/>Sunday · 10:00 AM & 6:00 PM</p><Link className="button" href="/visit">Plan Your Visit</Link></div></div></section>
  </>;
}
