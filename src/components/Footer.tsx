import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[#e5dfd6] bg-[#16181a] text-[#e5dfd6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="font-display text-xl font-bold text-white">
              {SITE_NAME}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#a8b0b8]">
              Precision floor and wall tile box estimation, 2-product box cost comparison, and independent
              reviews of tile cutters, spacers, leveling systems, and installation tools.
            </p>
            <p className="mt-4 text-xs text-[#8b949e]">
              Domicile: {LEGAL_OWNER.location}
              <br />
              Contact:{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e07a5f]">
              Tile &amp; Tool Category Hubs
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/category/${c.id}/`}
                    className="text-[#c5ccd4] transition-colors hover:text-white"
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e07a5f]">
              Trust &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about/" className="text-[#c5ccd4] hover:text-white">
                  About &amp; Editorial Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="text-[#c5ccd4] hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="text-[#c5ccd4] hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="text-[#c5ccd4] hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="text-[#c5ccd4] hover:text-white">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-[#c5ccd4] hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="text-[#c5ccd4] hover:text-white">
                  Full Guide Directory
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#2a2f35] pt-6 text-xs leading-relaxed text-[#8b949e]">
          <p>
            <strong>Affiliate Disclosure:</strong> {SITE_DOMAIN} is a participant in the Amazon Services LLC
            Associates Program and Amazon EU Associates Programme, affiliate advertising programs designed to
            provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and
            Amazon.es. As an Amazon Associate, we earn from qualifying purchases at no additional cost to you.
          </p>
          <p className="mt-3">
            © {year} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#e5dfd6] underline decoration-[#e07a5f]/70 underline-offset-4 transition-colors hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
