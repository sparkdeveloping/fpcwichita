import Image from "next/image";
import { getLatestVideos } from "@/lib/youtube";
import { site } from "@/content/site";

export async function VideoGrid({ limit = 4 }: { limit?: number }) {
  const videos = await getLatestVideos(limit);
  if (!videos.length) return <div className="empty-state"><p>Latest service feed is temporarily unavailable.</p><a className="text-link" href={site.social.youtube}>Open FPC Wichita on YouTube ↗</a></div>;
  return <div className="video-grid">{videos.map((video, index) => <a className={`video-card ${index === 0 ? "featured" : ""}`} href={video.url} key={video.id}><div className="video-image"><Image src={video.thumbnail} alt="" fill sizes={index === 0 ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 30vw"}/><span>▶</span></div><div><p>{new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: site.timezone }).format(new Date(video.publishedAt))}</p><h3>{video.title}</h3></div></a>)}</div>;
}
