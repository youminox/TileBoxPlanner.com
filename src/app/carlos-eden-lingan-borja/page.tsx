import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Publisher",
  description: `Official publisher identification for ${SITE_DOMAIN}, owned and directed by Carlos Eden Lingan Borja (Charlie Lingan). Editorial responsibility, brand background, and direct tiling inquiries.`,
  alternates: { canonical: PAGE_CANONICAL },
  openGraph: {
    type: "profile",
    url: PAGE_CANONICAL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — ${SITE_DOMAIN}`,
    description: `Meet the legal owner and editorial director of ${SITE_DOMAIN}, our full-carton tile box calculator, and independent tiling tool evaluations.`,
  },
};

const COMMERCIAL_CREDENTIALS = [
  {
    index: "01",
    name: "You Minox",
    detail:
      "Digital commerce and niche editorial venture emphasizing structured buyer guidance, clear specifications, and practical product selection.",
  },
  {
    index: "02",
    name: "Venzzio",
    detail:
      "Consumer-focused brand built around disciplined positioning, dependable presentation, and honest communication with everyday buyers.",
  },
  {
    index: "03",
    name: "Proflimsa",
    detail:
      "Established commercial operation demonstrating hands-on supply execution, consistent service quality, and accountable brand management.",
  },
];

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    url: PAGE_CANONICAL,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Legal Owner & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Variant 1: Architectural Tile-Grid Editorial Header */}
      <section className="tile-grid-bg border-b border-[#e5dfd6] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#dfd5c7] bg-white p-7 sm:p-10 shadow-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#b84a27]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#b84a27]">
              Official Ownership &amp; E-E-A-T Identification
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#16181a] sm:text-5xl">
              Carlos Eden Lingan Borja{" "}
              <span className="text-[#b84a27]">(Charlie Lingan)</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#3f454d]">
              <strong className="text-[#16181a]">{SITE_DOMAIN}</strong> is
              legally owned and editorially directed by{" "}
              <strong className="text-[#16181a]">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              , founder, legal owner, and publisher of the platform. This page
              establishes transparent authorship and site ownership in alignment
              with <strong className="text-[#16181a]">Google AdSense</strong>{" "}
              standards, the{" "}
              <strong className="text-[#16181a]">
                Amazon Associates Operating Agreement
              </strong>
              , and Google&apos;s{" "}
              <strong className="text-[#16181a]">E-E-A-T</strong> principles.
            </p>

            {/* Structured 4-Cell Spec Strip */}
            <dl className="mt-7 grid grid-cols-1 gap-3 border-t border-[#e5dfd6] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#e5dfd6] bg-[#faf8f4] px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#525860]">
                  Legal Owner
                </dt>
                <dd className="mt-1 text-xs font-bold text-[#16181a]">
                  CARLOS EDEN LINGAN BORJA
                </dd>
              </div>
              <div className="rounded-xl border border-[#e5dfd6] bg-[#faf8f4] px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#525860]">
                  Public Name
                </dt>
                <dd className="mt-1 text-xs font-bold text-[#16181a]">
                  Charlie Lingan
                </dd>
              </div>
              <div className="rounded-xl border border-[#e5dfd6] bg-[#faf8f4] px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#525860]">
                  Domicile
                </dt>
                <dd className="mt-1 text-xs font-bold text-[#16181a]">
                  {LEGAL_OWNER.location}
                </dd>
              </div>
              <div className="rounded-xl border border-[#e5dfd6] bg-[#faf8f4] px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#525860]">
                  Direct Email
                </dt>
                <dd className="mt-1 text-xs font-bold">
                  <a
                    href="mailto:info@charlielingan.com"
                    className="text-[#b84a27] underline hover:text-[#93381b]"
                  >
                    info@charlielingan.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Stacked Editorial Sections (Variant 1) */}
      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8 space-y-8">
        {/* Section 1: Ownership & Editorial Governance */}
        <section className="rounded-2xl border border-[#dfd5c7] bg-white p-7 sm:p-8 shadow-sm space-y-4">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#b84a27]">
            Publisher Responsibility
          </span>
          <h2 className="font-display text-2xl font-bold text-[#16181a] sm:text-3xl">
            Legal Ownership &amp; Editorial Integrity on TileBoxPlanner.com
          </h2>
          <p className="text-sm leading-relaxed text-[#3f454d] sm:text-base">
            Every carton-rounding formula, waste-margin table, and installation
            tool review published on {SITE_DOMAIN} is overseen directly by{" "}
            <strong className="text-[#16181a]">CARLOS EDEN LINGAN BORJA</strong>{" "}
            (Charlie Lingan). Clear owner disclosure lets homeowners,
            contractors, and partners trace who stands behind our coverage
            calculations and verify how advertising and affiliate relationships
            are separated from product evaluations.
          </p>
          <p className="text-sm leading-relaxed text-[#3f454d] sm:text-base">
            When reviewing rail cutters, wet tile saws, spacers, or leveling
            clips, we base recommendations on structural rigidity, cutting
            capacity, and jobsite durability rather than commission rates.
            Readers get candid trade-offs upfront so DIY bathroom and kitchen
            remodels stay on budget.
          </p>
        </section>

        {/* Section 2: Niche Purpose */}
        <section className="rounded-2xl border border-[#dfd5c7] bg-white p-7 sm:p-8 shadow-sm space-y-4">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#b84a27]">
            Why This Tool Exists
          </span>
          <h2 className="font-display text-2xl font-bold text-[#16181a] sm:text-3xl">
            Why TileBoxPlanner.com Calculates Full Tile Cartons &amp; Cut-Waste
            Margins
          </h2>
          <p className="text-sm leading-relaxed text-[#3f454d] sm:text-base">
            Showroom tags list tile prices per square foot, yet retailers only
            sell sealed full cartons whose net coverage varies wildly from 8.5
            to 22 square feet per box. Under-ordering by even three pieces can
            stall an installation when a dye lot sells out, while over-ordering
            wastes hundreds of dollars in non-returnable opened boxes.{" "}
            {SITE_DOMAIN} solves that exact gap by converting floor and wall
            measurements into full ceiling-rounded boxes with realistic 10% to
            20% cut-waste margins for straight, brick-bond, diagonal, and
            herringbone layouts.
          </p>
          <p className="text-sm leading-relaxed text-[#3f454d] sm:text-base">
            Our side-by-side two-product box comparison reveals when a slightly
            higher per-square-foot tile actually finishes cheaper overall due to
            smarter carton sizing, paired with practical buying guides on manual
            score-and-snap cutters, diamond blades, spacers, and lippage
            leveling systems that save time and prevent cracked porcelain.
          </p>
        </section>

        {/* Section 3: Business Trajectory Credential Card */}
        <section className="rounded-2xl border border-[#dfd5c7] bg-[#faf8f4] p-7 sm:p-8 shadow-sm space-y-5">
          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#b84a27]">
              Entrepreneurial Credentials
            </span>
            <h2 className="font-display text-2xl font-bold text-[#16181a] sm:text-3xl">
              Commercial Brand Trajectory Behind TileBoxPlanner.com
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-[#3f454d] sm:text-base">
            Charlie Lingan is a digital entrepreneur and builder of established
            brands with a practical background in commercial execution and
            buyer-oriented digital publishing. His professional trajectory
            includes established business references such as{" "}
            <strong className="text-[#16181a]">You Minox</strong>,{" "}
            <strong className="text-[#16181a]">Venzzio</strong>, and{" "}
            <strong className="text-[#16181a]">Proflimsa</strong>—experience
            that informs the disciplined specification checks and transparent
            editorial workflow behind {SITE_DOMAIN}.
          </p>

          <div className="grid gap-4 md:grid-cols-3 pt-1">
            {COMMERCIAL_CREDENTIALS.map((cred) => (
              <div
                key={cred.name}
                className="rounded-xl border border-[#dfd5c7] bg-white p-5 space-y-2"
              >
                <span className="inline-block rounded-md bg-[#16181a] px-2 py-0.5 text-[11px] font-semibold tracking-wider text-[#e07a5f]">
                  {cred.index}
                </span>
                <h3 className="font-display text-lg font-bold text-[#16181a]">
                  {cred.name}
                </h3>
                <p className="text-xs leading-relaxed text-[#525860] sm:text-sm">
                  {cred.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Official Founder Site Reference (SINGLE External Dofollow Link) */}
        <section className="rounded-2xl border border-[#dfd5c7] bg-white p-7 sm:p-8 shadow-sm space-y-3">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#b84a27]">
            Official Founder Website
          </span>
          <h2 className="font-display text-2xl font-bold text-[#16181a]">
            More About the TileBoxPlanner.com Publisher at charlielingan.com
          </h2>
          <p className="text-sm leading-relaxed text-[#3f454d] sm:text-base">
            Readers, tile tool manufacturers, and editorial partners looking to
            explore Charlie Lingan&apos;s broader entrepreneurial portfolio,
            publishing standards, and active web ventures beyond {SITE_DOMAIN}{" "}
            can visit{" "}
            <a
              href="https://charlielingan.com"
              className="font-semibold text-[#b84a27] underline decoration-[#b84a27]/60 underline-offset-4 transition-colors hover:text-[#93381b]"
            >
              charlielingan.com
            </a>{" "}
            for his official personal profile.
          </p>
        </section>

        {/* Section 5: Direct Contact Card */}
        <section className="rounded-2xl border border-[#2a2f35] bg-[#16181a] p-7 sm:p-8 text-[#e5dfd6] space-y-4">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#e07a5f]">
            Direct Publisher Contact
          </span>
          <h2 className="font-display text-2xl font-bold text-white">
            Contact TileBoxPlanner.com for Carton Coverage Updates &amp;
            Business Inquiries
          </h2>
          <p className="text-sm leading-relaxed text-[#c5ccd4] sm:text-base">
            Noticed a revised manufacturer box-coverage spec, want to suggest a
            new tile-cutter comparison or waste-margin scenario, or have a
            commercial, legal, or editorial inquiry? Write directly to the
            owner&apos;s inbox below.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#2a2f35] bg-[#1f2327] px-5 py-4">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#a8b0b8]">
                Official Email Address
              </span>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block text-base font-semibold text-[#e07a5f] underline underline-offset-4 hover:text-white"
              >
                info@charlielingan.com
              </a>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/about/"
                className="rounded-lg border border-[#3a4149] px-3.5 py-2 text-xs font-semibold text-[#e5dfd6] transition-colors hover:border-[#e07a5f] hover:text-white"
              >
                Editorial Methodology
              </Link>
              <Link
                href="/legal-notice/"
                className="rounded-lg border border-[#3a4149] px-3.5 py-2 text-xs font-semibold text-[#e5dfd6] transition-colors hover:border-[#e07a5f] hover:text-white"
              >
                Legal Notice
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
