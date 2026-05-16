import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getAllPosts() {
  const posts = await getCollection('posts', ({ data }) => {
    return import.meta.env.DEV || !data.draft;
  });

  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function getReadingTime(body = '') {
  const latinWords = body.match(/[A-Za-z0-9]+/g)?.length ?? 0;
  const cjkChars = body.match(/[\u4e00-\u9fff]/g)?.length ?? 0;
  const minutes = Math.max(1, Math.ceil((latinWords + cjkChars) / 320));

  return `${minutes} 分钟读完`;
}

export function slugifyTag(tag: string) {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

export function getTagStats(posts: Post[]) {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count, slug: slugifyTag(tag) }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
