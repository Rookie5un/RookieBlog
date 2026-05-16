import rss from '@astrojs/rss';
import { getAllPosts } from '@/lib/posts';
import { SITE } from '@/lib/site';

export async function GET() {
  const posts = await getAllPosts();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `blog/${post.id}/`,
    })),
  });
}
