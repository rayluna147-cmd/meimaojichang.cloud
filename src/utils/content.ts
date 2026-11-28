import { getCollection, type CollectionEntry } from 'astro:content';

export type BrandEntry = CollectionEntry<'brands'>;
export type BrandData = BrandEntry['data'];
export type ArticleEntry = CollectionEntry<'articles'>;

export async function getPublishedBrands(): Promise<BrandData[]> {
  const entries = await getCollection('brands', ({ data }) => data.status === 'published');
  return entries
    .map((e) => e.data)
    .sort((a, b) => {
      const orderA = a.rankOrder ?? 9999;
      const orderB = b.rankOrder ?? 9999;
      if (orderA !== orderB) return orderA - orderB;
      return a.name.localeCompare(b.name, 'zh-CN');
    });
}

export async function getPublishedArticles(): Promise<ArticleEntry[]> {
  const entries = await getCollection('articles', ({ data }) => data.status === 'published');
  return entries.sort((a, b) => b.data.updatedAt.localeCompare(a.data.updatedAt));
}
