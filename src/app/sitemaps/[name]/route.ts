import { getAllArticleIndex, getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [
    { name: "core.xml" },
    { name: "transactional.xml" },
    { name: "informational-1.xml" },
    { name: "informational-2.xml" },
    { name: "informational-3.xml" },
  ];
}

function renderUrlSet(entries: { loc: string; lastmod: string; changefreq: string; priority: string }[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const now = new Date().toISOString();
  const all = getAllArticleIndex();
  const entries: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [];

  if (name === "core.xml") {
    const staticPaths = [
      { path: "/", freq: "weekly", prio: "1.0" },
      { path: "/guides/", freq: "daily", prio: "0.9" },
      { path: "/about/", freq: "monthly", prio: "0.6" },
      { path: "/carlos-eden-lingan-borja/", freq: "monthly", prio: "0.7" },
      { path: "/affiliate-disclosure/", freq: "yearly", prio: "0.3" },
      { path: "/privacy-policy/", freq: "yearly", prio: "0.3" },
      { path: "/terms-of-service/", freq: "yearly", prio: "0.3" },
      { path: "/legal-notice/", freq: "yearly", prio: "0.3" },
      { path: "/contact/", freq: "yearly", prio: "0.4" },
    ];
    for (const s of staticPaths) {
      entries.push({ loc: `${SITE_URL}${s.path}`, lastmod: now, changefreq: s.freq, priority: s.prio });
    }
    for (const c of CLUSTERS) {
      entries.push({
        loc: `${SITE_URL}/category/${c.id}/`,
        lastmod: now,
        changefreq: "weekly",
        priority: "0.85",
      });
      const infoCount = getArticlesByCluster(c.id).filter((a) => a.type === "informational").length;
      const pages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
      for (let p = 2; p <= pages; p++) {
        entries.push({
          loc: `${SITE_URL}/category/${c.id}/page/${p}/`,
          lastmod: now,
          changefreq: "weekly",
          priority: "0.65",
        });
      }
    }
  } else if (name === "transactional.xml") {
    for (const a of all.filter((x) => x.type === "transactional")) {
      entries.push({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt ? new Date(a.updatedAt).toISOString() : now,
        changefreq: "monthly",
        priority: "0.85",
      });
    }
  } else if (name.startsWith("informational-")) {
    const chunkIdx = Number(name.replace("informational-", "").replace(".xml", "")) - 1;
    const infos = all.filter((x) => x.type === "informational");
    const slice = infos.slice(chunkIdx * 500, (chunkIdx + 1) * 500);
    for (const a of slice) {
      entries.push({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt ? new Date(a.updatedAt).toISOString() : now,
        changefreq: "monthly",
        priority: "0.75",
      });
    }
  }

  return new Response(renderUrlSet(entries), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
