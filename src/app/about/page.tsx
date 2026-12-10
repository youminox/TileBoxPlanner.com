import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Editorial Methodology",
  description:
    "Learn how TileBoxPlanner.com calculates full tile box requirements, cut-waste margins, and evaluates tile cutters, spacers, and leveling systems.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold text-[#16181a]">
        About {SITE_DOMAIN} &amp; Editorial Methodology
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#3f454d]">
        {SITE_NAME} was created to solve a costly, everyday renovation problem: tile is advertised by the
        square foot, but sold exclusively in sealed cartons. Comparing two tiles by sticker price per square
        foot frequently hides the real total project cost once cut waste and full-box rounding are applied.
      </p>

      <section id="methodology" className="mt-10 space-y-4 rounded-2xl border border-[#dfd5c7] bg-white p-6 shadow-sm">
        <h2 className="font-display text-2xl font-bold text-[#16181a]">
          How We Research &amp; Evaluate Products
        </h2>
        <p className="text-sm leading-relaxed text-[#3f454d]">
          Every buying guide and technical calculation published on {SITE_DOMAIN} follows four strict editorial
          rules:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-[#3f454d]">
          <li>
            <strong>TCNA &amp; ANSI A108 Alignment:</strong> Our thinset trowel notch recommendations, lippage
            tolerances (1/32&quot; for rectified joints under 1/4&quot;), and layout waste percentages follow
            Tile Council of North America (TCNA) and ANSI A108 installation guidelines.
          </li>
          <li>
            <strong>Real Box-Rounding Verification:</strong> Every room calculation uses conservative ceiling
            rounding (<code>Math.ceil</code>) so homeowners never end up one tile short from a discontinued
            dye lot.
          </li>
          <li>
            <strong>Objective Tool Evaluation:</strong> For manual score-and-snap cutters, wet tile saws,
            leveling systems, spacers, and diamond core bits, we compare rail rigidity, maximum rip/diagonal
            capacity, breaker force, blade kerf, material hardness ratings, and long-term replacement part
            availability.
          </li>
          <li>
            <strong>Editorial Independence:</strong> Affiliate commissions from Amazon.com and Amazon.es never
            buy rankings or alter our pros and cons. We never fabricate star ratings or synthetic user reviews.
          </li>
        </ul>
      </section>

      <section className="mt-8 rounded-2xl border border-[#e5dfd6] bg-[#faf8f4] p-6 text-sm text-[#3f454d]">
        <h2 className="font-display text-xl font-bold text-[#16181a]">Ownership &amp; Contact</h2>
        <p className="mt-2">
          {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>. For editorial inquiries, corrections, or partnership
          questions, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a27] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          or visit our{" "}
          <Link href="/contact/" className="font-semibold text-[#b84a27] underline">
            Contact page
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
