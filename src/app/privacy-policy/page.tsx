import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy, cookies, Google AdSense, Amazon Associates, and AI chat data practices for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 prose prose-slate">
      <h1>Privacy Policy</h1>
      <p>Last updated: December 2026</p>
      <p>
        This Privacy Policy describes how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
        <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong> (contact:{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>), collects, uses, and protects
        information when you visit our website.
      </p>
      <h2>1. Information We Collect</h2>
      <p>
        Our interactive Tile Box Calculator runs entirely in your browser and does not require account
        registration. If you use our optional online AI Chat Assistant, the messages you submit and a
        pseudonymous browser visitor identifier are processed and stored securely via Supabase to generate
        helpful tiling replies and monitor service quality. Do not share sensitive personal, payment, or
        government identification details in the chat.
      </p>
      <h2>2. Cookies &amp; Google AdSense</h2>
      <p>
        We use Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to
        serve ads based on a user&apos;s prior visits to this website or other websites. You may opt out of
        personalized advertising by visiting Google Ads Settings.
      </p>
      <h2>3. Amazon Associates Links</h2>
      <p>
        We detect your general browser timezone/locale solely in-browser to route Amazon links between
        Amazon.com (USA) and Amazon.es (Spain). When you click an Amazon link, Amazon&apos;s own privacy policy
        governs any subsequent browsing or purchases.
      </p>
      <h2>4. Your Rights &amp; Contact</h2>
      <p>
        To request deletion of chat records or inquire about data privacy, contact{" "}
        <strong>{LEGAL_OWNER.name}</strong> at <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
    </div>
  );
}
