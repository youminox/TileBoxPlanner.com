"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES?: string;
  label?: string;
  className?: string;
  regionOverride?: AmazonStoreRegion;
}

export default function AmazonButton({
  queryUS,
  queryES,
  label = "Check Price on Amazon",
  className = "",
  regionOverride,
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>(regionOverride || "US");

  useEffect(() => {
    if (regionOverride) {
      setRegion(regionOverride);
    } else {
      setRegion(detectUserAmazonRegion());
    }
  }, [regionOverride]);

  const href = buildAmazonSearchUrl(queryUS, region, queryES);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#b84a27] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#93381b] ${className}`}
    >
      <span>{label}</span>
      <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide">
        {region === "ES" ? "ES" : "US"}
      </span>
    </a>
  );
}
