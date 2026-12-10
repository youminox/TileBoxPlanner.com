"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  customQueryUS,
  customQueryES,
  customTitle,
}: {
  product: AmazonProductRecommendation;
  customQueryUS?: string;
  customQueryES?: string;
  customTitle?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(
    {
      queryUS: customQueryUS || product.queryUS,
      queryES: customQueryES || product.queryES,
      asinUS: customQueryUS ? undefined : product.asinUS,
      asinES: customQueryES ? undefined : product.asinES,
    },
    region
  );

  return (
    <aside className="my-8 rounded-2xl border border-[#dfd5c7] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#fdf1ec] px-3 py-1 text-xs font-semibold text-[#b84a27]">
          {product.badge}
        </span>
        <div className="inline-flex items-center gap-1 rounded-lg border border-[#e5dfd6] bg-[#f8f6f2] p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-md px-2 py-0.5 cursor-pointer ${
              region === "US" ? "bg-[#1e293b] text-white" : "text-[#525860]"
            }`}
          >
            Amazon.com (US)
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-md px-2 py-0.5 cursor-pointer ${
              region === "ES" ? "bg-[#1e293b] text-white" : "text-[#525860]"
            }`}
          >
            Amazon.es (ES)
          </button>
        </div>
      </div>

      <h3 className="mt-3 font-display text-xl font-bold text-[#16181a]">
        {customTitle || product.title}
      </h3>
      <p className="mt-1 text-sm text-[#525860]">{product.subtitle}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-[#2d3339]">
        {product.features.map((feat, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b84a27]" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#efe9df] pt-4">
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored"
          className="inline-flex items-center gap-2 rounded-lg bg-[#b84a27] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#93381b]"
        >
          <span>{product.ctaLabel}</span>
          <span aria-hidden="true">→</span>
        </a>
        <span className="text-[11px] text-[#6b7280]">
          Affiliate link ({region === "ES" ? "Amazon.es" : "Amazon.com"}) · No extra cost to you
        </span>
      </div>
    </aside>
  );
}
