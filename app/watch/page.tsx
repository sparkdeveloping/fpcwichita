import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { VideoGrid } from "@/components/VideoGrid";
import { getLatestVideos } from "@/lib/youtube";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Watch', 'Watch the latest services and Bible teaching from First Pentecostal Church of Wichita.', '/watch');

export default async function WatchPage() {
  const videos = await getLatestVideos(9);
  const videoSchema = videos.map((video) => ({
    "@type": "VideoObject",
    name: video.title,
    uploadDate: video.publishedAt,
    thumbnailUrl: [video.thumbnail],
    contentUrl: video.url,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    publisher: { "@type": "Organization", name: "FPC Wichita" },
  }));

  return (
    <>
      <PageHero eyebrow="Watch" title="See what Sunday sounds like." text="The latest services come directly from the official FPC Wichita YouTube feed so a first-time visitor can see the room before walking into it." />
      <section className="watch-page-v2"><div className="page-wrap"><div className="watch-page-intro" data-reveal><p className="eyebrow">Recent services</p><p>Worship. The Word. Prayer. Current FPC Wichita services, newest first.</p></div><VideoGrid limit={9} videos={videos} /></div></section>
      <section className="watch-study-v2"><div className="page-wrap watch-study-grid"><div data-reveal><p className="eyebrow">Go deeper</p><h2>Bible teaching beyond the livestream.</h2></div><div data-reveal><p>FPC’s current website also maintains online Bible Study material and a large archive of teaching resources.</p><div className="inline-actions"><a className="button button-light" href="https://www.fpcwichita.org/online-bible-study.html">Online Bible Study ↗</a><a href={site.social.youtube}>YouTube channel ↗</a></div></div></div></section>
      <section className="watch-visit-v2"><div className="page-wrap" data-reveal><p className="eyebrow">Ready to be in the room?</p><h2>Watching can answer questions. Visiting changes the perspective.</h2><Link className="button button-fire" href="/visit">Plan my first visit</Link></div></section>
      {videoSchema.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": videoSchema }) }} />}
    </>
  );
}
