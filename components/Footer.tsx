import Link from "next/link";
import { servicesText, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-wrap footer-grid">
        <div className="footer-brand">
          <p className="eyebrow">First Pentecostal Church</p>
          <h2>FPC Wichita</h2>
          <p>{site.address.full}<br /><a href={`tel:${site.phone}`}>{site.phone}</a></p>
          <p className="footer-schedule">{servicesText()}</p>
        </div>
        <div><h3>Next</h3><Link href="/visit">Plan Your Visit</Link><Link href="/connect">Connect</Link><Link href="/events">Events</Link><Link href="/watch">Watch</Link></div>
        <div><h3>Receive</h3><Link href="/prayer">Prayer</Link><Link href="/bible-study">Bible Study</Link><Link href="/give">Give</Link><Link href="/contact">Contact</Link></div>
        <div><h3>Follow</h3><a href={site.social.instagram}>Instagram</a><a href={site.social.facebook}>Facebook</a><a href={site.social.youtube}>YouTube</a><Link href="/about/upci">UPCI</Link><Link href="/privacy">Privacy</Link></div>
      </div>
      <div className="page-wrap footer-bottom"><span>© {new Date().getFullYear()} FPC Wichita</span><span>Wichita, Kansas · Privacy-conscious forms</span></div>
    </footer>
  );
}
