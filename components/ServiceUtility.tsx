import Link from "next/link";
import { getNextService } from "@/lib/next-service";
import { site } from "@/content/site";

export function ServiceUtility() {
  const next = getNextService();
  return (
    <section className="service-utility" aria-label="Service information">
      <div className="page-wrap service-grid">
        <div><span>Next service</span><strong>{next.when} · {next.time}</strong></div>
        <div><span>Location</span><strong>1755 E MacArthur Rd</strong></div>
        <div><span>Languages</span><strong>Spanish + French translation</strong></div>
        <div><span>Questions?</span><strong><a href={`tel:${site.phone}`}>{site.phone}</a></strong></div>
        <Link className="service-arrow" href="/visit" aria-label="Plan your visit">↗</Link>
      </div>
    </section>
  );
}
