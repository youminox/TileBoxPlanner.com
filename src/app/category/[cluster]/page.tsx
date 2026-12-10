import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return { title: "Category Not Found" };

  const canonical = `${SITE_URL}/category/${cluster.id}/`;
  return {
    title: `${cluster.name} — Reviews & Box Math Guides`,
    description: cluster.description,
    alternates: { canonical },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const items = getArticlesByCluster(cluster.id);
  const transactional = items.filter((a) => a.type === "transactional");
  const informational = items.filter((a) => a.type === "informational");
  const totalPages = Math.max(1, Math.ceil(informational.length / INFO_PER_HUB_PAGE));
  const pageItems = informational.slice(0, INFO_PER_HUB_PAGE);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster.name,
        item: `${SITE_URL}/category/${cluster.id}/`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#525860]">
        <Link href="/" className="hover:text-[#b84a27]">
          Home
        </Link>
        <span>/</span>
        <Link href="/guides/" className="hover:text-[#b84a27]">
          Guides
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#16181a]">{cluster.shortName}</span>
      </nav>

      <header className="rounded-3xl border border-[#dfd5c7] bg-white p-7 shadow-sm">
        <span className="inline-block rounded-full bg-[#fdf1ec] px-3 py-1 text-xs font-bold text-[#b84a27]">
          Topic Silo · {transactional.length} Tool Reviews + {informational.length} Technical Guides
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#16181a] sm:text-4xl">
          {cluster.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#525860]">{cluster.description}</p>
        <div className="mt-5">
          <Link
            href="/#calculator"
            className="inline-flex items-center gap-2 rounded-lg bg-[#b84a27] px-4 py-2 text-xs font-semibold text-white hover:bg-[#93381b]"
          >
            Launch Tile Box &amp; Waste Calculator →
          </Link>
        </div>
      </header>

      {/* Transactional Buying Guides with Real <100KB WebP Photos */}
      {transactional.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#16181a]">
            Top Buying Guides &amp; Side-by-Side Comparisons
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#dfd5c7] bg-white shadow-sm transition-all hover:border-[#b84a27] hover:shadow-md"
              >
                {art.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#ebe5dc]">
                    <img
                      src={art.image}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#b84a27]">
                    Buying Guide · {art.wordCount.toLocaleString()} words
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#16181a] group-hover:text-[#b84a27]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#525860]">{art.metaDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Informational Guides (Page 1 of Static HTML Pagination) */}
      <section className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-[#16181a]">
            Measurement, Box Math &amp; Technical Guides (Page 1 of {totalPages})
          </h2>
          <span className="text-xs font-medium text-[#525860]">
            Showing {pageItems.length} of {informational.length} guides
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="group rounded-xl border border-[#e5dfd6] bg-white p-4 transition-all hover:border-[#b84a27] hover:shadow-xs"
            >
              <div className="text-[11px] font-semibold text-[#6b7280]">
                {art.readTime} · {art.wordCount.toLocaleString()} words
              </div>
              <h3 className="mt-1 text-sm font-bold text-[#16181a] group-hover:text-[#b84a27]">
                {art.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#525860]">{art.metaDescription}</p>
            </Link>
          ))}
        </div>

        {/* Complete Static HTML Pagination (guarantees <= 3 clicks from Home for every URL) */}
        {totalPages > 1 && (
          <nav
            aria-label="Cluster Pagination"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <Link
                key={num}
                href={num === 1 ? `/category/${cluster.id}/` : `/category/${cluster.id}/page/${num}/`}
                aria-current={num === 1 ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                  num === 1
                    ? "bg-[#1e293b] text-white"
                    : "border border-[#d6cfc4] bg-white text-[#16181a] hover:border-[#b84a27] hover:text-[#b84a27]"
                }`}
              >
                Page {num}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </div>
  );
}
