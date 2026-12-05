import { posts } from "#site/content";
import { getPublishedPosts, getDeduplicatedPosts, getAllTags } from "@/lib/posts";
import HomeContent from "@/components/blog/HomeContent";
import { getShortStats } from "@/lib/shortStats";

export const revalidate = 3600;

export default async function Home() {
  const published = getPublishedPosts(posts);
  const deduplicated = getDeduplicatedPosts(published);
  const recent = deduplicated.slice(0, 7);
  const tags = getAllTags(deduplicated).slice(0, 12);

  const shortStats = await getShortStats();

  return <HomeContent recent={recent} tags={tags} shortStats={shortStats} />;
}
