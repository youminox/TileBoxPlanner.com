import Link from "next/link";
import TileBoxCalculator from "@/components/TileBoxCalculator";
import {
  getAllArticleIndex,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticles,
} from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  const featuredTransactional = getFeaturedTransactionalArticles(6);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, { trans: number; info: number }>();
  for (const a of allArticles) {
    const cur = clusterCounts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    clusterCounts.set(a.cluster, cur);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Convert floor and wall dimensions into exact full tile boxes with cut-waste margins and compare two differently packaged tile products side by side.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: "info@charlielingan.com",
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* Hero Section */}
      <section className="tile-grid-bg border-b border-[#e5dfd6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dfd5c7] bg-white px-3.5 py-1 text-xs font-semibold text-[#1e293b] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#b84a27]" />
              Exact Full-Box Math · Cut-Waste Budgeting · Tool Reviews
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#16181a] sm:text-5xl">
              Stop Overpaying for Tile Boxes.{" "}
              <span className="text-[#b84a27]">Compare True Boxed Project Cost.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#525860] sm:text-lg">
              Convert any floor or wall measurement into exact full boxes with your chosen cut-waste margin
              (10%–20%), and compare two tiles sold in different box coverages to see which actually costs less to
              complete the exact same surface.
            </p>
          </div>

          {/* Interactive Calculator & 2-Product Comparator */}
          <div className="mt-10">
            <TileBoxCalculator />
          </div>

          {/* Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { stat: "Math.ceil()", label: "True Full-Carton Rounding" },
              { stat: "10%–20%", label: "Layout-Specific Cut Margins" },
              { stat: "50 Reviews", label: "Cutters, Levelers & Spacers" },
              { stat: "1,500 Guides", label: "Room & Overage Math Library" },
            ].map((m) => (
              <div
                key={m.label}
                className="reveal-up rounded-2xl border border-[#e5dfd6] bg-white/90 p-4 text-center shadow-xs"
              >
                <div className="font-display text-2xl font-bold text-[#1e293b]">{m.stat}</div>
                <div className="mt-1 text-xs font-medium text-[#525860]">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Transactional Tool Reviews WITH Real <100KB WebP Photos */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#b84a27]">
              Tested Installation Gear &amp; Comparisons
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#16181a]">
              Featured Tile Cutter, Leveling &amp; Tool Buying Guides
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#525860]">
              Side-by-side specification tables, real pros and cons, and Amazon US/ES pricing for manual
              score-and-snap cutters, wet tile saws, leveling systems, spacers, and installation kits.
            </p>
          </div>
          <Link
            href="/guides/"
            className="rounded-xl border border-[#1e293b] px-4 py-2 text-xs font-semibold text-[#1e293b] hover:bg-[#1e293b] hover:text-white transition-colors"
          >
            Browse All 50 Reviews →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTransactional.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="reveal-up group flex flex-col overflow-hidden rounded-2xl border border-[#dfd5c7] bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#b84a27] hover:shadow-md"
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
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#b84a27]">
                  Buying Guide · Comparison
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#16181a] group-hover:text-[#b84a27]">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#525860]">
                  {art.metaDescription}
                </p>
                <div className="mt-auto pt-4 text-xs font-semibold text-[#1e293b] group-hover:text-[#b84a27]">
                  Read full comparison →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Box Presentation Changes Real Project Cost */}
      <section className="border-y border-[#e5dfd6] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#b84a27]">
              How Full-Box Math Works
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#16181a]">
              Why Cheaper Per-Sq-Ft Tile Often Costs More at Checkout
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Measure Net Zones & Deduct Fixed Obstacles",
                body: "Split L-shaped floors, alcoves, and shower walls into clean rectangles, then subtract vanities or windows only when they exceed 10 sq ft so you never run short on perimeter cuts.",
              },
              {
                step: "02",
                title: "Apply True Pattern Cut-Waste Margins",
                body: "Straight grid layouts lose ~10% to perimeter rips, 1/3-offset large-format porcelain loses 12%–15%, and 45-degree diagonal or herringbone patterns demand 15%–20% overage.",
              },
              {
                step: "03",
                title: "Compare Full-Carton Rounding Across Brands",
                body: "Tile is sold by sealed box, not fractional square feet. A 17.4 sq ft carton at $3.40/sq ft can cost more than a 10.76 sq ft carton at $3.65/sq ft when rounding up forces buying 14 spare sq ft.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="reveal-up rounded-2xl border border-[#e5dfd6] bg-[#faf8f4] p-6"
              >
                <span className="font-display text-3xl font-bold text-[#b84a27]/80">{item.step}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#16181a]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525860]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Category Hubs Grid (Click 1 from Home) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#b84a27]">
            Complete Topical Silos
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#16181a]">
            Explore All 10 Tile Planning &amp; Installation Tool Hubs
          </h2>
          <p className="mt-2 text-sm text-[#525860]">
            Every hub combines hands-on Amazon tool comparisons with deep room-measurement, box-coverage, and
            cut-overage calculation guides.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => {
            const counts = clusterCounts.get(c.id) || { trans: 0, info: 0 };
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                className="reveal-up group flex flex-col rounded-2xl border border-[#dfd5c7] bg-white p-5 shadow-xs transition-all hover:border-[#b84a27] hover:shadow-md"
              >
                <h3 className="font-display text-base font-bold text-[#16181a] group-hover:text-[#b84a27]">
                  {c.shortName}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#525860]">{c.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-[#efe9df] pt-3 text-[11px] font-semibold text-[#1e293b]">
                  <span>{counts.trans + counts.info} guides</span>
                  <span className="text-[#b84a27]">Open →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Measurement & Overage Informational Guides (No Images) */}
      {featuredInfo.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#b84a27]">
                Room Measurement &amp; Overage Math
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#16181a]">
                Popular Box Calculation &amp; Layout Guides
              </h2>
            </div>
            <Link href="/guides/" className="text-xs font-semibold text-[#b84a27] hover:underline">
              View all 1,500 technical guides →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInfo.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group rounded-2xl border border-[#e5dfd6] bg-white p-5 transition-all hover:border-[#b84a27] hover:shadow-sm"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#525860]">
                  {art.readTime} · {art.wordCount.toLocaleString()} words
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#16181a] group-hover:text-[#b84a27]">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#525860]">{art.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
