import Image from "next/image";
import Link from "next/link";
import { servicesText, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer-v2">
      <div className="page-wrap footer-top-v2">
        <div className="footer-brand-v2">
          <Image src="/images/fpc-lockup.png" alt="FPC Wichita" width={2048} height={409} />
          <p>{site.address.full}<br /><a href={`tel:${site.phone}`}>{site.phone}</a></p>
          <p className="footer-schedule-v2">{servicesText()}<br />In-service Spanish + French + Swahili translation</p>
        </div>
        <div className="footer-nav-v2">
          <div><span className="micro-label">Visit</span><Link href="/visit">Plan Your Visit</Link><a href={site.directionsUrl}>Directions ↗</a><Link href="/contact">Contact</Link></div>
          <div><span className="micro-label">Church life</span><Link href="/connect">Connect</Link><Link href="/watch">Watch</Link><Link href="/events">Events</Link><Link href="/about">About</Link></div>
          <div><span className="micro-label">Receive</span><Link href="/prayer">Prayer</Link><Link href="/bible-study">Bible Study</Link><Link href="/give">Give</Link><Link href="/about/beliefs">Beliefs</Link></div>
          <div><span className="micro-label">Follow</span><a href={site.social.instagram}>Instagram ↗</a><a href={site.social.facebook}>Facebook ↗</a><a href={site.social.youtube}>YouTube ↗</a><Link href="/privacy">Privacy</Link></div>
        </div>
      </div>
      <div className="page-wrap app-strip-v2">
        <div><span className="micro-label">FPC Wichita app</span><p>Events, giving, Bible reading, announcements, and more.</p></div>
        <div><a href={site.app.apple}>App Store ↗</a><a href={site.app.google}>Google Play ↗</a></div>
      </div>
      <div className="page-wrap footer-bottom-v2"><span>© {new Date().getFullYear()} First Pentecostal Church of Wichita</span><span>United Pentecostal Church International</span></div>
    </footer>
  );
}
