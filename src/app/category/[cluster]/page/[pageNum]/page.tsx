import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { cluster: string; pageNum: string }[] = [];
  for (const c of CLUSTERS) {
    const infoCount = getArticlesByCluster(c.id).filter((a) => a.type === "informational").length;
    const totalPages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
    for (let p = 2; p <= totalPages; p++) {
      params.push({ cluster: c.id, pageNum: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; pageNum: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, pageNum } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return { title: "Page Not Found" };

  const canonical = `${SITE_URL}/category/${cluster.id}/page/${pageNum}/`;
  return {
    title: `${cluster.name} — Page ${pageNum}`,
    description: `${cluster.description} (Archive page ${pageNum}).`,
    alternates: { canonical },
  };
}

export default async function CategoryPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; pageNum: string }>;
}) {
  const { cluster: clusterId, pageNum } = await params;
  const cluster = getClusterById(clusterId);
  const page = Number(pageNum);
  if (!cluster || !Number.isInteger(page) || page < 2) notFound();

  const informational = getArticlesByCluster(cluster.id).filter(
    (a) => a.type === "informational"
  );
  const totalPages = Math.max(1, Math.ceil(informational.length / INFO_PER_HUB_PAGE));
  if (page > totalPages) notFound();

  const start = (page - 1) * INFO_PER_HUB_PAGE;
  const pageItems = informational.slice(start, start + INFO_PER_HUB_PAGE);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#525860]">
        <Link href="/" className="hover:text-[#b84a27]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${cluster.id}/`} className="hover:text-[#b84a27]">
          {cluster.shortName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#16181a]">Page {page}</span>
      </nav>

      <header className="border-b border-[#e5dfd6] pb-6">
        <h1 className="font-display text-3xl font-bold text-[#16181a]">
          {cluster.name} — Page {page} of {totalPages}
        </h1>
        <p className="mt-2 text-sm text-[#525860]">{cluster.description}</p>
      </header>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pageItems.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="group rounded-xl border border-[#e5dfd6] bg-white p-4 transition-all hover:border-[#b84a27] hover:shadow-xs"
          >
            <div className="text-[11px] font-semibold text-[#6b7280]">
              {art.readTime} · {art.wordCount.toLocaleString()} words
            </div>
            <h2 className="mt-1 text-sm font-bold text-[#16181a] group-hover:text-[#b84a27]">
              {art.title}
            </h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#525860]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      <nav
        aria-label="Cluster Pagination"
        className="mt-10 flex flex-wrap items-center justify-center gap-2"
      >
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <Link
            key={num}
            href={num === 1 ? `/category/${cluster.id}/` : `/category/${cluster.id}/page/${num}/`}
            aria-current={num === page ? "page" : undefined}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
              num === page
                ? "bg-[#1e293b] text-white"
                : "border border-[#d6cfc4] bg-white text-[#16181a] hover:border-[#b84a27] hover:text-[#b84a27]"
            }`}
          >
            Page {num}
          </Link>
        ))}
      </nav>
    </div>
  );
}
