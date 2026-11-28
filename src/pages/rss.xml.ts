import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@data/site';
import { getPublishedArticles } from '@utils/content';

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();
  return rss({
    title: `${SITE.name} - ${SITE.tagline}`,
    description: SITE.description,
    site: context.site ?? SITE.domain,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: new Date(article.data.publishedAt),
      link: `/articles/${article.id}/`,
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
