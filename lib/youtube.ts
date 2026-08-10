import { site } from "@/content/site";

export type YouTubeVideo = {
  id: string;
  title: string;
  publishedAt: string;
  url: string;
  thumbnail: string;
};

const decode = (value: string) =>
  value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");

export async function getLatestVideos(limit = 6): Promise<YouTubeVideo[]> {
  const channelId = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || site.youtubeChannelId;
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

  try {
    const response = await fetch(url, { next: { revalidate: 900 }, signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(`YouTube feed returned ${response.status}`);
    const xml = await response.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
    const now = Date.now();

    return entries
      .map((entry) => {
        const id = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1];
        const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        const publishedAt = entry.match(/<published>(.*?)<\/published>/)?.[1];
        if (!id || !title || !publishedAt) return null;
        return {
          id,
          title: decode(title),
          publishedAt,
          url: `https://www.youtube.com/watch?v=${id}`,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        } satisfies YouTubeVideo;
      })
      .filter((video): video is YouTubeVideo => video !== null && +new Date(video.publishedAt) <= now)
      .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
      .slice(0, limit);
  } catch {
    return [];
  }
}
