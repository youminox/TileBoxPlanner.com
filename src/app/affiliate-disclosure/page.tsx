import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 prose prose-slate">
      <h1>Amazon Affiliate Disclosure</h1>
      <p>
        <strong>{SITE_DOMAIN}</strong> is a participant in the Amazon Services LLC Associates Program (United
        States, tracking ID <code>tileboxplanner-20</code>) and the Amazon EU Associates Programme (Spain,
        tracking ID <code>tileboxplanner-21</code>), affiliate advertising programs designed to provide a means
        for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.es.
      </p>
      <p>
        <strong>As an Amazon Associate, we earn from qualifying purchases.</strong> When you click on an
        outbound Amazon product link on {SITE_DOMAIN} and complete a qualifying purchase, we may receive a small
        commission at no additional cost to you. All outbound affiliate links are marked with{" "}
        <code>rel=&quot;nofollow sponsored&quot;</code> in compliance with Google Search guidelines and FTC
        endorsement disclosure rules.
      </p>
      <p>
        Product prices, box coverages, and stock availability on Amazon change frequently. Always verify final
        carton square footage, shade/dye-lot notes, and current pricing directly on the Amazon product page
        before ordering.
      </p>
      <p>
        This website is owned by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
        <strong>{LEGAL_OWNER.location}</strong>. Questions may be sent to{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
    </div>
  );
}
