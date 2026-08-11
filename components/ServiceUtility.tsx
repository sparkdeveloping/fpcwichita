import Link from "next/link";
import { site } from "@/content/site";

export function ServiceUtility() {
  return (
    <section className="service-utility-v2" id="sunday" aria-label="Service times">
      <div className="page-wrap service-utility-grid">
        <div className="service-utility-title" data-reveal><span className="micro-label">This Sunday</span><h2>Know before you go.</h2></div>
        <div className="service-fact" data-reveal><span>01</span><small>Morning</small><strong>10:00 AM</strong></div>
        <div className="service-fact" data-reveal><span>02</span><small>Evening</small><strong>6:00 PM</strong></div>
        <div className="service-fact" data-reveal><span>03</span><small>Location</small><strong>1755 E MacArthur Rd</strong></div>
        <div className="service-fact" data-reveal><span>04</span><small>Translation</small><strong>Spanish + French + Swahili</strong></div>
        <Link href="/visit" className="service-utility-action" data-reveal><span>Make Sunday easier</span><b>Plan my visit ↗</b></Link>
      </div>
    </section>
  );
}
