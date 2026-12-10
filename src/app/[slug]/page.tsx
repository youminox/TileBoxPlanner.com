import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  getAllArticleIndex,
  getAllArticleSlugs,
  getArticleBySlug,
  type ArticleIndexEntry,
} from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Guide Not Found" };

  const canonical = `${SITE_URL}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: SITE_DOMAIN,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      ...(article.type === "transactional" && article.image
        ? {
            images: [
              {
                url: `${SITE_URL}${article.image}`,
                width: article.imageWidth || 840,
                height: article.imageHeight || 560,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: article.type === "transactional" && article.image ? "summary_large_image" : "summary",
      title: article.title,
      description: article.metaDescription,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const allIndex = getAllArticleIndex();
  const bySlug = new Map<string, ArticleIndexEntry>(allIndex.map((e) => [e.slug, e]));

  const related: ArticleIndexEntry[] = [];
  for (const relSlug of article.relatedSlugs || []) {
    const found = bySlug.get(relSlug);
    if (found && found.slug !== article.slug) {
      related.push(found);
    }
  }

  if (related.length < 4) {
    for (const item of allIndex) {
      if (
        item.cluster === article.cluster &&
        item.slug !== article.slug &&
        !related.some((r) => r.slug === item.slug)
      ) {
        related.push(item);
        if (related.length >= 4) break;
      }
    }
  }

  return <ArticleLayout article={article} relatedArticles={related.slice(0, 6)} />;
}
