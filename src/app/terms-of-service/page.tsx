import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service and calculator disclaimer for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 prose prose-slate">
      <h1>Terms of Service</h1>
      <p>Last updated: December 2026</p>
      <p>
        By accessing <strong>{SITE_DOMAIN}</strong>, operated by <strong>{LEGAL_OWNER.name}</strong> (Lima,
        Peru), you agree to these Terms of Service.
      </p>
      <h2>1. Informational &amp; Estimation Purpose Only</h2>
      <p>
        All tile box calculations, cut-waste percentages, thinset coverage figures, and tool comparisons on{" "}
        {SITE_DOMAIN} are provided for general planning and informational purposes. Always double-check room
        dimensions on site, verify actual printed square footage per carton with your tile supplier, and
        consult a licensed tile contractor for structural or waterproofing assemblies.
      </p>
      <h2>2. Intellectual Property</h2>
      <p>
        All original text, calculator software, data tables, and visual assets published on {SITE_DOMAIN} are
        the property of {LEGAL_OWNER.name} and may not be bulk-scraped, republished, or commercially redistributed
        without prior written permission.
      </p>
      <h2>3. External Links</h2>
      <p>
        {SITE_DOMAIN} links to third-party merchants including Amazon.com and Amazon.es. We are not responsible
        for third-party pricing, shipping, warranties, or order fulfillment.
      </p>
      <h2>4. Contact</h2>
      <p>
        Legal and terms inquiries: <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
    </div>
  );
}
