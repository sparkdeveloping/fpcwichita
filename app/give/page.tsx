import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Give', "Give securely to First Pentecostal Church of Wichita through the church's current Pushpay giving experience.", '/give');

export default function GivePage() {
  return (
    <>
      <PageHero eyebrow="Give" title="Worship through giving." text="FPC’s current giving page frames generosity as gratitude, faith, and obedience—not a transaction." />
      <section className="give-v2"><div className="page-wrap give-grid-v2"><div data-reveal><p className="eyebrow">Current giving provider</p><h2>Pushpay</h2><p>FPC’s official giving link currently redirects to the church’s Pushpay experience.</p><a className="button button-fire" href={site.giveUrl}>Give securely ↗</a></div><div className="give-verse-card" data-reveal><span aria-hidden="true">✦</span><p>Giving supports the ministry and mission of the local church while expressing gratitude to God for His grace.</p></div></div></section>
    </>
  );
}
