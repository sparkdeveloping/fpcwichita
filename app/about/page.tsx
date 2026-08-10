import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { RemoteMedia } from "@/components/RemoteMedia";
import { media } from "@/content/media";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('About', 'Who FPC Wichita is: an Apostolic Pentecostal church in Wichita with a gospel vision reaching from the city to the world.', '/about');

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About FPC" title="A Wichita church with a world-sized gospel vision." text="First Pentecostal Church is an Apostolic Pentecostal congregation affiliated with the United Pentecostal Church International." />
      <section className="about-story-v2"><div className="page-wrap about-story-grid"><div className="about-story-copy" data-reveal><p className="eyebrow">The mission</p><h2>Evangelize.<br />Edify.<br />Encourage.</h2><p>FPC states its vision plainly: carry the gospel of Jesus Christ to the whole world. Its public ministry life points toward evangelism, Bible teaching, prayer, worship, fellowship, and discipleship.</p><p className="about-quote">“There is room in the house of God for everybody.”</p></div><div className="about-story-media" data-reveal><Image src="/images/fpc-campus-social.jpg" alt="First Pentecostal Church of Wichita campus" fill sizes="(max-width:900px) 100vw, 48vw" /></div></div></section>
      <section className="about-conviction-v2"><div className="page-wrap about-conviction-grid"><div data-reveal><p className="eyebrow">Apostolic identity</p><h2>The Word is not background material.</h2></div><div data-reveal><p>FPC’s public teaching and its UPCI affiliation place Scripture, the gospel of Jesus Christ, the new birth, Spirit-filled living, worship, prayer, holiness, and mission at the center of church life.</p><div className="inline-actions"><Link href="/about/beliefs">What we believe ↗</Link><Link href="/about/upci">About the UPCI ↗</Link></div></div></div></section>
      <section className="about-media-v2"><RemoteMedia src={media.camp.src} fallback={media.camp.fallback} alt={media.camp.alt} position={media.camp.position} /><div className="about-media-overlay"><div className="page-wrap" data-reveal><p className="eyebrow">From Wichita to the world</p><h2>Local church.<br />Global gospel.</h2><a className="button button-light" href={media.camp.href}>Watch a recent service ↗</a></div></div></section>
      <section className="about-links-v2"><div className="page-wrap"><Link href="/about/leadership" data-reveal><span>01</span><h3>Leadership</h3><p>Meet the pastoral leadership serving FPC Wichita.</p><b>Explore ↗</b></Link><Link href="/about/beliefs" data-reveal><span>02</span><h3>What We Believe</h3><p>A concise overview of Apostolic Pentecostal beliefs.</p><b>Explore ↗</b></Link><Link href="/about/upci" data-reveal><span>03</span><h3>UPCI</h3><p>Understand FPC’s relationship to the United Pentecostal Church International.</p><b>Explore ↗</b></Link></div></section>
    </>
  );
}
