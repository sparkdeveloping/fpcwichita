import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { RemoteMedia } from "@/components/RemoteMedia";
import { media } from "@/content/media";

export function Hero() {
  return (
    <section className="hero-v2" aria-labelledby="hero-title">
      <div className="hero-media-wrap" aria-hidden="true" data-parallax="0.7">
        <RemoteMedia src={media.hero.src} fallback={media.hero.fallback} alt="" className="hero-media" position={media.hero.position} eager />
        <div className="hero-media-wash" />
      </div>
      <div className="hero-flame" aria-hidden="true" data-parallax="0.35"><BrandLogo variant="flame" /></div>
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="page-wrap hero-v2-inner">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow hero-kicker"><span>Sunday · 10:00 AM + 6:00 PM</span><span>Wichita, Kansas</span></p>
          <h1 id="hero-title">COME<br /><em>EXPECTING.</em></h1>
          <p className="hero-lede">A church centered on worship, the Word, prayer, and the conviction that God still moves.</p>
          <div className="hero-actions">
            <Link className="button button-fire" href="/visit">Plan my first visit</Link>
            <a className="button button-quiet-light" href={media.hero.href}>See a recent Sunday <span aria-hidden="true">▶</span></a>
          </div>
        </div>
        <aside className="hero-proof" data-reveal>
          <span className="hero-proof-index">01</span>
          <p>Before you ever walk through the door, see the room, hear the preaching, and arrive with less uncertainty.</p>
          <a href="#sunday" className="hero-scroll">Start here <span aria-hidden="true">↓</span></a>
        </aside>
      </div>
      <div className="hero-bottom-rule" aria-hidden="true"><span /><span /><span /><span /></div>
    </section>
  );
}
