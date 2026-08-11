import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ServiceUtility } from "@/components/ServiceUtility";
import { NextServiceCard } from "@/components/NextServiceCard";
import { ExperiencePanels } from "@/components/ExperiencePanels";
import { SocialMoments } from "@/components/SocialMoments";
import { MinistryGrid } from "@/components/MinistryGrid";
import { VideoGrid } from "@/components/VideoGrid";
import { BrandLogo } from "@/components/BrandLogo";
import { site } from "@/content/site";

export default async function Home() {
  return (
    <>
      <Hero />
      <ServiceUtility />

      <section className="visitor-psychology">
        <div className="page-wrap visitor-psychology-grid">
          <div className="visitor-psychology-heading" data-reveal>
            <p className="eyebrow">Your first Sunday</p>
            <h2>Less uncertainty.<br /><em>More room to worship.</em></h2>
          </div>
          <div className="visitor-reassurance-list">
            <article data-reveal>
              <span>01</span>
              <h3>I don’t know anyone.</h3>
              <p>That is okay. FPC’s own visitor language emphasizes warm greetings and a church that wants to stay connected with guests.</p>
            </article>
            <article data-reveal>
              <span>02</span>
              <h3>I don’t know what to expect.</h3>
              <p>Watch a real service first. See the room, hear the preaching, and arrive already familiar with the atmosphere.</p>
            </article>
            <article data-reveal>
              <span>03</span>
              <h3>I just need the basics.</h3>
              <p>Sunday services are at 10:00 AM and 6:00 PM at 1755 E MacArthur Road, with Spanish and French in-service translation.</p>
            </article>
          </div>
          <div className="visitor-next-card"><NextServiceCard /></div>
        </div>
      </section>

      <section className="house-v2">
        <div className="house-v2-mark" aria-hidden="true" data-parallax="0.4"><BrandLogo variant="circle" /></div>
        <div className="page-wrap house-v2-grid">
          <div className="house-v2-copy" data-reveal>
            <p className="eyebrow">The house</p>
            <h2>Conviction<br />without distance.</h2>
            <p className="house-statement">“There is room in the house of God for everybody.”</p>
            <p>FPC Wichita is an Apostolic Pentecostal church affiliated with the UPCI, with a public ministry life centered on the Word, worship, prayer, evangelism, and spiritual growth.</p>
            <div className="inline-actions"><Link href="/about">Who we are ↗</Link><Link href="/about/beliefs">What we believe ↗</Link></div>
          </div>
          <div className="house-v2-image" data-reveal>
            <Image src="/images/fpc-campus-social.jpg" alt="First Pentecostal Church of Wichita campus" fill sizes="(max-width: 900px) 100vw, 50vw" />
            <div className="house-v2-image-label"><span>1755</span><p>E MacArthur Rd<br />Wichita, Kansas</p></div>
          </div>
        </div>
      </section>

      <ExperiencePanels />

      <section className="receive-v2">
        <div className="page-wrap receive-v2-inner">
          <div className="receive-heading" data-reveal>
            <p className="eyebrow">Receive</p>
            <h2>Come with what<br />you’re carrying.</h2>
            <p>You do not have to become a visitor lead before somebody will pray with you. Start where you are.</p>
          </div>
          <div className="receive-paths">
            <Link href="/prayer" data-reveal><span>01</span><h3>Need prayer?</h3><p>Share a request with clear privacy choices.</p><b>Request prayer ↗</b></Link>
            <Link href="/bible-study" data-reveal><span>02</span><h3>Want to study the Bible?</h3><p>Request a free Home Bible Study in the Greater Wichita area.</p><b>Request a Bible Study ↗</b></Link>
            <Link href="/contact" data-reveal><span>03</span><h3>Want to talk?</h3><p>Ask a question before you ever walk into the building.</p><b>Talk to someone ↗</b></Link>
          </div>
        </div>
      </section>

      <section className="find-place-v2">
        <div className="page-wrap">
          <div className="split-heading" data-reveal>
            <div><p className="eyebrow">Find your place</p><h2>There are people here in your season of life.</h2></div>
            <p>Current FPC public channels show ministry to children, teenagers, adults, the Asian and Filipino community, Bible-study seekers, and people needing prayer.</p>
          </div>
          <MinistryGrid />
          <div className="section-cta-v2" data-reveal><Link className="button button-dark" href="/connect">Explore Connect</Link><Link className="text-action" href="/contact">Ask where you fit ↗</Link></div>
        </div>
      </section>

      <section className="social-proof-v2">
        <div className="page-wrap">
          <div className="split-heading light" data-reveal>
            <div><p className="eyebrow">What God is doing</p><h2>FPC should feel alive on Monday, too.</h2></div>
            <p>These are current ministry signals from FPC Wichita’s public social channels—not invented campaign copy.</p>
          </div>
          <SocialMoments />
          <div className="social-follow-row" data-reveal><a href={site.social.instagram}>Instagram ↗</a><a href={site.social.facebook}>Facebook ↗</a><a href={site.social.youtube}>YouTube ↗</a></div>
        </div>
      </section>

      <section className="watch-v2-home">
        <div className="page-wrap">
          <div className="watch-v2-heading" data-reveal>
            <p className="eyebrow">Watch</p>
            <h2>See a Sunday<br /><em>before Sunday.</em></h2>
            <p>The latest FPC Wichita services come directly from the official YouTube feed. No generic sermon library. No fabricated titles.</p>
          </div>
          <VideoGrid limit={4} />
          <div className="section-cta-v2" data-reveal><Link className="button button-dark" href="/watch">Watch more services</Link><a className="text-action" href={site.social.youtube}>YouTube channel ↗</a></div>
        </div>
      </section>

      <section className="app-v2">
        <div className="app-v2-flame" aria-hidden="true"><BrandLogo variant="flame" /></div>
        <div className="page-wrap app-v2-grid">
          <div data-reveal><p className="eyebrow">Stay connected</p><h2>The FPC app is where church life keeps moving.</h2></div>
          <div data-reveal><p>FPC’s current app provides upcoming events, giving, Bible access, registrations, announcements, notifications, and media.</p><div className="app-buttons"><a className="button button-light" href={site.app.apple}>App Store ↗</a><a className="button button-quiet-light" href={site.app.google}>Google Play ↗</a></div></div>
        </div>
      </section>

      <section className="final-invite-v2">
        <div className="page-wrap final-invite-v2-grid">
          <div data-reveal><p className="eyebrow">This Sunday</p><h2>There’s room<br />for you.</h2></div>
          <div className="final-invite-details" data-reveal><p><strong>10:00 AM + 6:00 PM</strong><br />{site.address.full}</p><p>Spanish + French + Swahili in-service translation</p><Link className="button button-fire" href="/visit">Plan my first visit</Link><a href={site.directionsUrl}>Get directions ↗</a></div>
        </div>
      </section>
    </>
  );
}
