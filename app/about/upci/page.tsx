import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('UPCI', 'FPC Wichita is affiliated with the United Pentecostal Church International, a global Oneness Pentecostal organization.', '/about/upci');

export default function UpciPage() {
  return (
    <>
      <PageHero eyebrow="UPCI" title="Part of a global Apostolic family." text="FPC Wichita’s official About page identifies the church as affiliated with the United Pentecostal Church International." />
      <section className="upci-v2"><div className="page-wrap upci-grid-v2"><div data-reveal><p className="eyebrow">Shared identity</p><h2>Oneness. New birth. Holy living. Passionate worship.</h2></div><div data-reveal><p>The UPCI describes its identity around belief in the Oneness of God, the new birth experience in Acts 2:38, Spirit-filled and holy Christian living, passionate worship, the gifts of the Spirit, and carrying the gospel to all people.</p><div className="inline-actions"><a className="button button-dark" href="https://upci.org/">Visit UPCI ↗</a><Link href="/about/beliefs">Our beliefs ↗</Link></div></div></div></section>
      <section className="upci-scripture-v2"><div className="page-wrap" data-reveal><span>ACTS 2</span><h2>“This promise is unto you, and to your children, and to all that are afar off...”</h2><p>Acts 2:39</p></div></section>
    </>
  );
}
