import Link from "next/link";
import {
  type ArticleData,
  type ArticleIndexEntry,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}

export default function ArticleLayout({ article, relatedArticles }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || "Tile Planning & Tools";
  const clusterProduct = getClusterAmazonProduct(article.cluster);
  const isTransactional = article.type === "transactional";
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Comparison Table" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "product-reviews", label: "Detailed Product Evaluations" });
  }
  for (const sec of article.sections) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Valid, spam-free JSON-LD (NEVER fabricated AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Editorial Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(isTransactional && article.image
      ? { image: [`${SITE_URL}${article.image}`] }
      : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#525860]">
        <Link href="/" className="hover:text-[#b84a27]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/category/${article.cluster}/`} className="hover:text-[#b84a27]">
          {clusterName}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#16181a]">{article.title}</span>
      </nav>

      {/* Affiliate Transparency Disclosure near Top */}
      <div className="mb-6 rounded-xl border border-[#e5dfd6] bg-[#faf8f4] px-4 py-2.5 text-xs text-[#525860]">
        <strong>Editorial Disclosure:</strong> {SITE_DOMAIN} is reader-supported. When you buy tile tools or
        supplies through our Amazon links, we may earn an affiliate commission at no extra cost to you.{" "}
        <Link href="/about/#methodology" className="underline hover:text-[#b84a27]">
          How we evaluate tools &amp; box math
        </Link>
        .
      </div>

      {/* Header */}
      <header className="border-b border-[#e5dfd6] pb-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <Link
            href={`/category/${article.cluster}/`}
            className="rounded-full bg-[#fdf1ec] px-3 py-1 text-[#b84a27] hover:bg-[#f9e1d7]"
          >
            {clusterName}
          </Link>
          <span className="rounded-full bg-[#e9edf2] px-3 py-1 text-[#1e293b]">
            {isTransactional ? "Buying Guide & Comparison" : "Technical Guide & Math"}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#16181a] sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#525860]">
          <span>
            By <strong className="text-[#16181a]">{SITE_NAME} Editorial Team</strong>
          </span>
          <span>Updated {article.updatedAt}</span>
          <span>{article.readTime}</span>
          <span>{article.wordCount.toLocaleString()} words</span>
        </div>
      </header>

      {/* Direct Featured-Snippet Answer */}
      <section className="mt-7 rounded-2xl border-l-4 border-[#b84a27] bg-white p-5 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-[#b84a27]">
          {isTransactional ? "Bottom-Line Recommendation" : "Direct Answer"}
        </p>
        <p className="mt-2 text-base leading-relaxed text-[#16181a]">{article.directAnswer}</p>
      </section>

      {/* TRANSACTIONAL ONLY: Above-the-Fold Quick Comparison Table + Realistic <100KB WebP Photo */}
      {isTransactional && article.comparisonTable && (
        <section id="quick-comparison" className="mt-8">
          <h2 className="font-display text-2xl font-bold text-[#16181a]">
            {article.comparisonTable.caption || "Quick Side-by-Side Comparison"}
          </h2>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-[#dfd5c7] bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1e293b] text-xs uppercase tracking-wider text-white">
                <tr>
                  {article.comparisonTable.headers.map((h, i) => (
                    <th key={i} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe9df]">
                {article.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-[#faf8f4]" : "bg-white"}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-[#16181a]" : "text-[#3f454d]"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* STRICT RULE: Render <img> ONLY on transactional pages with a verified WebP */}
      {isTransactional && article.image && (
        <figure className="mt-8 overflow-hidden rounded-2xl border border-[#dfd5c7] bg-white shadow-sm">
          <img
            src={article.image}
            alt={article.imageAlt || article.title}
            width={article.imageWidth || 840}
            height={article.imageHeight || 560}
            loading="eager"
            decoding="async"
            className="h-auto w-full object-cover"
          />
          <figcaption className="border-t border-[#efe9df] px-4 py-2.5 text-xs text-[#525860]">
            {article.imageAlt || article.title}
          </figcaption>
        </figure>
      )}

      {/* Table of Contents (Jump Links for Google SERP) */}
      {tocItems.length > 0 && (
        <nav
          aria-label="Table of Contents"
          className="mt-8 rounded-2xl border border-[#e5dfd6] bg-white p-5 shadow-sm"
        >
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#1e293b]">
            On This Page
          </h2>
          <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            {tocItems.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-[#3f454d] transition-colors hover:text-[#b84a27] hover:underline"
                >
                  {idx + 1}. {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* TRANSACTIONAL ONLY: Detailed Product Evaluations (4–6 products) */}
      {isTransactional && article.products && article.products.length > 0 && (
        <section id="product-reviews" className="mt-10 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#16181a]">
            Top Picks: Hands-On Specification &amp; Value Analysis
          </h2>
          {article.products.map((prod, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#dfd5c7] bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  {prod.badge && (
                    <span className="inline-block rounded-full bg-[#fdf1ec] px-3 py-0.5 text-xs font-bold text-[#b84a27]">
                      {prod.badge}
                    </span>
                  )}
                  <h3 className="mt-2 font-display text-xl font-bold text-[#16181a]">
                    {idx + 1}. {prod.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#525860]">
                    <strong>Best For:</strong> {prod.bestFor}
                    {prod.priceRange ? ` · Typical Range: ${prod.priceRange}` : ""}
                  </p>
                </div>
                <AmazonButton
                  queryUS={prod.queryUS}
                  queryES={prod.queryES}
                  label="Check Price on Amazon"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#2d3339]">{prod.analysis}</p>

              <div className="mt-4 grid gap-4 sm:grid-cols-3 text-xs">
                <div className="rounded-xl bg-[#faf8f4] p-3.5 border border-[#efe9df]">
                  <div className="font-bold uppercase tracking-wider text-[#1e293b]">Key Specs</div>
                  <ul className="mt-2 space-y-1 text-[#3f454d]">
                    {prod.keySpecs.map((s, si) => (
                      <li key={si}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-emerald-50/50 p-3.5 border border-emerald-200/70">
                  <div className="font-bold uppercase tracking-wider text-emerald-900">Pros</div>
                  <ul className="mt-2 space-y-1 text-emerald-950">
                    {prod.pros.map((p, pi) => (
                      <li key={pi}>+ {p}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-amber-50/50 p-3.5 border border-amber-200/70">
                  <div className="font-bold uppercase tracking-wider text-amber-900">Cons</div>
                  <ul className="mt-2 space-y-1 text-amber-950">
                    {prod.cons.map((c, ci) => (
                      <li key={ci}>− {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Main Content Sections */}
      <div className="mt-10 space-y-10">
        {article.sections.map((sec, sIdx) => {
          const secId = sec.id || slugifyHeading(sec.heading);
          return (
            <section key={sIdx} id={secId} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-[#16181a]">{sec.heading}</h2>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-[#2d3339]">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 rounded-xl border border-[#efe9df] bg-white p-5 text-sm text-[#2d3339]">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b84a27]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div className="mt-5 overflow-x-auto rounded-2xl border border-[#dfd5c7] bg-white shadow-sm">
                  {sec.table.caption && (
                    <div className="border-b border-[#efe9df] bg-[#faf8f4] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1e293b]">
                      {sec.table.caption}
                    </div>
                  )}
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#1e293b] text-xs uppercase tracking-wider text-white">
                      <tr>
                        {sec.table.headers.map((h, hi) => (
                          <th key={hi} className="px-4 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#efe9df]">
                      {sec.table.rows.map((row, ri) => (
                        <tr key={ri} className={ri % 2 === 1 ? "bg-[#faf8f4]" : "bg-white"}>
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-4 py-2.5 ${ci === 0 ? "font-semibold text-[#16181a]" : "text-[#3f454d]"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Inject Contextual Amazon Product Card after section 1 on every page */}
              {sIdx === 1 && (
                <AmazonProductCard
                  product={clusterProduct}
                  customQueryUS={article.amazonProductFocus}
                />
              )}
            </section>
          );
        })}
      </div>

      {/* Fallback Contextual Amazon Card if fewer than 2 sections */}
      {article.sections.length < 2 && (
        <AmazonProductCard
          product={clusterProduct}
          customQueryUS={article.amazonProductFocus}
        />
      )}

      {/* TRANSACTIONAL ONLY: Buyer's Guide */}
      {isTransactional && article.buyersGuide && (
        <section
          id="buyers-guide"
          className="mt-10 rounded-2xl border border-[#dfd5c7] bg-white p-6 shadow-sm"
        >
          <h2 className="font-display text-2xl font-bold text-[#16181a]">
            {article.buyersGuide.heading}
          </h2>
          <div className="mt-3 space-y-4 text-base leading-relaxed text-[#2d3339]">
            {article.buyersGuide.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Calculator Internal CTA */}
      <section className="mt-10 rounded-2xl bg-[#1e293b] p-6 text-white">
        <h2 className="font-display text-xl font-bold">
          Compare Two Tile Box Presentations for Your Exact Room
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Plug your floor or wall dimensions, cut-waste margin, and two competing box coverages into our free
          calculator to see full cartons required and true total project cost.
        </p>
        <div className="mt-4">
          <Link
            href="/#calculator"
            className="inline-flex items-center gap-2 rounded-lg bg-[#b84a27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#93381b]"
          >
            Open Tile Box Calculator →
          </Link>
        </div>
      </section>

      {/* FAQs */}
      {article.faqs && article.faqs.length > 0 && (
        <section id="faqs" className="mt-12 scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-[#16181a]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {article.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#e5dfd6] bg-white p-5 shadow-sm"
              >
                <h3 className="text-base font-bold text-[#16181a]">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3f454d]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* E-E-A-T Author & Editorial Methodology Box */}
      <section className="mt-12 rounded-2xl border border-[#e5dfd6] bg-[#faf8f4] p-5 text-sm">
        <div className="font-bold text-[#16181a]">About {SITE_NAME} Editorial Standards</div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#525860]">
          Every box calculation formula on {SITE_DOMAIN} follows TCNA and ANSI A108 installation standards for
          substrate flatness, thinset coverage, and layout overage. Our tool comparisons evaluate cutting capacity,
          rail rigidity, diamond blade kerf, lippage tolerance, and verified buyer specifications.{" "}
          <Link href="/about/#methodology" className="font-semibold text-[#b84a27] underline">
            Read our full research methodology →
          </Link>
        </p>
      </section>

      {/* Cluster Interlinking (0 Orphan Pages) */}
      {relatedArticles.length > 0 && (
        <section className="mt-12 border-t border-[#e5dfd6] pt-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#16181a]">
              Related Guides in {clusterName}
            </h2>
            <Link
              href={`/category/${article.cluster}/`}
              className="text-xs font-semibold text-[#b84a27] hover:underline"
            >
              View full hub →
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}/`}
                className="group rounded-xl border border-[#e5dfd6] bg-white p-4 transition-all hover:border-[#b84a27] hover:shadow-sm"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#b84a27]">
                  {rel.type === "transactional" ? "Tool Review & Comparison" : "Measurement & Math Guide"}
                </span>
                <div className="mt-1 text-sm font-bold text-[#16181a] group-hover:text-[#b84a27]">
                  {rel.title}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
