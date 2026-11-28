import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      '机场推荐',
      '客户端指南',
      'Clash专题',
      'iOS客户端',
      '其他客户端',
      '故障排查',
      '知识库',
    ]),
    tags: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    author: z.string().default('没毛编辑部'),
    publishedAt: z.string(),
    updatedAt: z.string(),
    status: z.enum(['draft', 'published']).default('published'),
    featured: z.boolean().default(false),
    relatedClients: z.array(z.string()).default([]),
    relatedBrands: z.array(z.string()).default([]),
    relatedSlugs: z.array(z.string()).default([]),
    sources: z.array(z.string()).default([]),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

const planSchema = z.object({
  name: z.string(),
  price: z.string(),
  currency: z.string().default('CNY'),
  billingPeriod: z.string().optional(),
  traffic: z.string().optional(),
  validity: z.string().optional(),
  deviceLimit: z.string().optional(),
  speedLimit: z.string().optional(),
  description: z.string().optional(),
  source: z.string().optional(),
  lastVerifiedAt: z.string().optional(),
});

const testRecordSchema = z.object({
  testedAt: z.string(),
  testLocation: z.string().optional(),
  network: z.string().optional(),
  device: z.string().optional(),
  client: z.string().optional(),
  planName: z.string().optional(),
  nodeName: z.string().optional(),
  latency: z.string().optional(),
  downloadSpeed: z.string().optional(),
  uploadSpeed: z.string().optional(),
  method: z.string().optional(),
  source: z.string().optional(),
});

const brands = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/brands' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    logo: z.string().optional(),
    description: z.string(),
    officialWebsite: z.string().optional(),
    registrationUrl: z.string().optional(),
    hasAffiliateLink: z.boolean().default(false),
    promoCode: z.string().optional(),
    featured: z.boolean().default(false),
    rankOrder: z.number().optional(),
    status: z.enum(['draft', 'published']).default('draft'),
    priceRange: z.string().optional(),
    suitableFor: z.array(z.string()).default([]),
    serviceFeatures: z.array(z.string()).default([]),
    supportedPlatforms: z.array(z.string()).default([]),
    supportedClients: z.array(z.string()).default([]),
    pros: z.array(z.string()).default([]),
    cons: z.array(z.string()).default([]),
    buyingNotes: z.array(z.string()).default([]),
    reviewSections: z
      .array(
        z.object({
          heading: z.string(),
          paragraphs: z.array(z.string()),
        })
      )
      .default([]),
    plans: z.array(planSchema).default([]),
    testRecords: z.array(testRecordSchema).default([]),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    relatedArticleSlugs: z.array(z.string()).default([]),
    lastVerifiedAt: z.string().optional(),
    sourceNotes: z.array(z.string()).default([]),
  }),
});

export const collections = { articles, brands };
