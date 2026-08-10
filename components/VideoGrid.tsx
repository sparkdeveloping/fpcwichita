import { getLatestVideos, type YouTubeVideo } from "@/lib/youtube";
import { site } from "@/content/site";
import { RemoteMedia } from "@/components/RemoteMedia";

export async function VideoGrid({ limit = 4, videos }: { limit?: number; videos?: YouTubeVideo[] }) {
  const items = videos ?? await getLatestVideos(limit);
  const visible = items.slice(0, limit);
  if (!visible.length) {
    return <div className="watch-fallback"><p className="large-copy">The live feed is temporarily unavailable here.</p><a className="button button-dark" href={site.social.youtube}>Open FPC Wichita on YouTube ↗</a></div>;
  }
  return (
    <div className="video-grid-v2">
      {visible.map((video, index) => (
        <a className={`video-card-v2 ${index === 0 ? "is-featured" : ""}`} href={video.url} key={video.id} data-reveal>
          <div className="video-media-v2">
            <RemoteMedia src={index === 0 ? video.thumbnail.replace("hqdefault", "maxresdefault") : video.thumbnail} fallback={video.thumbnail} alt="" position="50% 50%" />
            <span className="play-disc" aria-hidden="true">▶</span>
          </div>
          <div className="video-copy-v2">
            <span className="micro-label">{new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: site.timezone }).format(new Date(video.publishedAt))}</span>
            <h3>{video.title.replace(/\s*-\s*Live Service$/i, "")}</h3>
            <b>Watch service ↗</b>
          </div>
        </a>
      ))}
    </div>
  );
}
