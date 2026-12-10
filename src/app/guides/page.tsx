import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Tile Box Guides & Installation Tool Reviews",
  description:
    "Browse all 10 topic hubs, 50 tile cutter and leveling tool comparisons, and 1,500 room-measurement and box-overage guides on TileBoxPlanner.com.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  const all = getAllArticleIndex();
  const transactional = all.filter((a) => a.type === "transactional");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#b84a27]">
          {SITE_DOMAIN} Knowledge Index
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#16181a]">
          All Tile Planning Hubs &amp; Tool Comparisons
        </h1>
        <p className="mt-3 text-base text-[#525860]">
          Explore all 10 specialized topic silos below—covering manual cutters, wet saws, leveling systems,
          spacers, trowels, hole saws, waterproofing membranes, laser layout tools, and full-box project math.
        </p>
      </header>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-[#16181a]">10 Topic Category Hubs</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => {
            const count = all.filter((a) => a.cluster === c.id).length;
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                className="rounded-2xl border border-[#dfd5c7] bg-white p-4 hover:border-[#b84a27] hover:shadow-sm"
              >
                <div className="font-display text-base font-bold text-[#16181a]">{c.shortName}</div>
                <p className="mt-1 text-xs text-[#525860] line-clamp-2">{c.description}</p>
                <div className="mt-3 text-[11px] font-semibold text-[#b84a27]">{count} articles →</div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold text-[#16181a]">
          All {transactional.length} Transactional Buying Guides &amp; Tool Comparisons
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {transactional.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="group overflow-hidden rounded-2xl border border-[#dfd5c7] bg-white shadow-xs hover:border-[#b84a27]"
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
              <div className="p-4">
                <h3 className="font-display text-base font-bold text-[#16181a] group-hover:text-[#b84a27]">
                  {art.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#525860]">{art.metaDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
