import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Ownership and legal imprint for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 prose prose-slate">
      <h1>Legal Notice</h1>
      <p>
        In compliance with applicable digital publishing transparency standards, the ownership details for{" "}
        <strong>{SITE_DOMAIN}</strong> are stated below:
      </p>
      <ul>
        <li>
          <strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})
        </li>
        <li>
          <strong>Owner / Publisher:</strong> {LEGAL_OWNER.name}
        </li>
        <li>
          <strong>Domicile:</strong> {LEGAL_OWNER.location}
        </li>
        <li>
          <strong>Contact Email:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>
        </li>
      </ul>
      <p>
        {SITE_DOMAIN} provides independent tile box estimation software, installation budgeting guides, and
        affiliate product comparisons monetized via Amazon Associates (US &amp; Spain) and Google AdSense.
      </p>
    </div>
  );
}
