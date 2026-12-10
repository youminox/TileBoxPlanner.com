import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  bestFor: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  priceRange?: string;
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id?: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTable;
}

export interface ArticleData {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  searchIntentSummary: string;
  amazonProductFocus: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleIndexEntry {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  wordCount: number;
  image?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  imageAlt?: string | null;
  readTime: string;
  updatedAt: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

let cachedIndex: ArticleIndexEntry[] | null = null;

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (cachedIndex) return cachedIndex;
  const slugs = getAllArticleSlugs();
  const list: ArticleIndexEntry[] = [];
  for (const slug of slugs) {
    const a = getArticleBySlug(slug);
    if (!a) continue;
    list.push({
      slug: a.slug,
      type: a.type,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      wordCount: a.wordCount,
      image: a.type === "transactional" ? a.image || null : null,
      imageWidth: a.type === "transactional" ? a.imageWidth || 840 : null,
      imageHeight: a.type === "transactional" ? a.imageHeight || 560 : null,
      imageAlt: a.type === "transactional" ? a.imageAlt || a.title : null,
      readTime: a.readTime,
      updatedAt: a.updatedAt,
    });
  }
  cachedIndex = list;
  return list;
}

export function getArticlesByCluster(cluster: string): ArticleIndexEntry[] {
  return getAllArticleIndex().filter((a) => a.cluster === cluster);
}

export function getFeaturedTransactionalArticles(limit = 6): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "transactional" && Boolean(a.image))
    .slice(0, limit);
}

export function getFeaturedInformationalArticles(limit = 6): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "informational")
    .slice(0, limit);
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}
