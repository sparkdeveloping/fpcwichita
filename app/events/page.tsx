import { PageHero } from "@/components/PageHero";
import { SocialMoments } from "@/components/SocialMoments";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Events', 'Current FPC Wichita church life, recurring services, app links, and official social announcements.', '/events');

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Events" title="Church life moves all week." text="Use the FPC app and official social channels for current registrations and announcements; use this page for the recurring rhythm and recent ministry signals." />
      <section className="weekly-rhythm-v2"><div className="page-wrap"><div className="split-heading" data-reveal><div><p className="eyebrow">Every week</p><h2>The rhythm you can count on.</h2></div><p>These service times are currently listed by FPC Wichita.</p></div><div className="weekly-rhythm-grid"><article data-reveal><span>Sunday</span><strong>10:00 AM</strong><p>Morning worship</p></article><article data-reveal><span>Sunday</span><strong>6:00 PM</strong><p>Evening worship</p></article><article data-reveal><span>Wednesday</span><strong>7:00 PM</strong><p>Midweek service</p></article></div></div></section>
      <section className="events-current-v2"><div className="page-wrap"><div className="split-heading light" data-reveal><div><p className="eyebrow">Recent FPC life</p><h2>Current signals from the public channels.</h2></div><p>These cards link back to FPC’s official social presence so details stay connected to the original announcement.</p></div><SocialMoments /></div></section>
      <section className="events-app-v2"><div className="page-wrap events-app-grid"><div data-reveal><p className="eyebrow">Registrations + announcements</p><h2>For the most current event details, use the FPC app.</h2></div><div data-reveal><p>FPC’s app includes calendars, event registrations, announcements, notifications, giving, and media.</p><div className="app-buttons"><a className="button button-dark" href={site.app.apple}>App Store ↗</a><a className="button button-outline-dark" href={site.app.google}>Google Play ↗</a></div></div></div></section>
    </>
  );
}
