import type { MetadataRoute } from "next";
import { getAllArticleIndex, getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/guides/`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/about/`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/affiliate-disclosure/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/legal-notice/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/contact/`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const clusterRoutes: MetadataRoute.Sitemap = [];
  for (const c of CLUSTERS) {
    clusterRoutes.push({
      url: `${SITE_URL}/category/${c.id}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    });
    const infoCount = getArticlesByCluster(c.id).filter((a) => a.type === "informational").length;
    const pages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
    for (let p = 2; p <= pages; p++) {
      clusterRoutes.push({
        url: `${SITE_URL}/category/${c.id}/page/${p}/`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.65,
      });
    }
  }

  const articleRoutes: MetadataRoute.Sitemap = getAllArticleIndex().map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: a.updatedAt ? new Date(a.updatedAt) : now,
    changeFrequency: "monthly",
    priority: a.type === "transactional" ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...clusterRoutes, ...articleRoutes];
}
