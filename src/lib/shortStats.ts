import { shortsChannelId } from "@/config/shorts";

export interface ShortStats {
  views: number;
  publishedAt: string;
}

const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${shortsChannelId}`;
const REFRESH_SECONDS = 3600;

function readTag(entry: string, pattern: RegExp): string | undefined {
  return entry.match(pattern)?.[1];
}

export async function getShortStats(): Promise<Record<string, ShortStats>> {
  try {
    const response = await fetch(FEED_URL, { next: { revalidate: REFRESH_SECONDS } });
    if (!response.ok) {
      return {};
    }
    const feed = await response.text();
    const stats: Record<string, ShortStats> = {};
    for (const [, entry] of feed.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const id = readTag(entry, /<yt:videoId>([\w-]+)<\/yt:videoId>/);
      const publishedAt = readTag(entry, /<published>([^<]+)<\/published>/);
      const views = readTag(entry, /<media:statistics views="(\d+)"/);
      if (id && publishedAt && views) {
        stats[id] = { views: Number(views), publishedAt };
      }
    }
    return stats;
  } catch {
    return {};
  }
}
