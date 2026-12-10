import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact the editorial team and owner of ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold text-[#16181a]">Contact {SITE_DOMAIN}</h1>
      <p className="mt-4 text-base text-[#525860]">
        Have a question about a room box calculation, a tool specification, or an editorial correction? Reach
        out directly by email or use the live Tile Box AI chat widget in the bottom-right corner.
      </p>
      <div className="mt-8 rounded-2xl border border-[#dfd5c7] bg-white p-6 shadow-sm space-y-3 text-sm">
        <div>
          <span className="font-bold text-[#16181a]">Publisher / Owner:</span> {LEGAL_OWNER.name}
        </div>
        <div>
          <span className="font-bold text-[#16181a]">Location:</span> {LEGAL_OWNER.location}
        </div>
        <div>
          <span className="font-bold text-[#16181a]">Email:</span>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a27] underline">
            {LEGAL_OWNER.email}
          </a>
        </div>
      </div>
    </div>
  );
}
