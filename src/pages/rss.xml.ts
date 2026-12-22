import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { site } from '../data/site';

export async function GET(context: APIContext) {
  const posts = await getCollection('writing', (p) => !p.data.draft);
  posts.sort((a, b) => +b.data.published - +a.data.published || a.data.order - b.data.order);
  return rss({
    title: `${site.name} (${site.alias}), write-ups`,
    description: 'Write-ups of fixed vulnerabilities and my own security projects.',
    site: context.site!,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.summary, pubDate: p.data.published, link: `/writing/${p.id}/` })),
  });
}
