"use client";

import { useState } from "react";
import Link from "next/link";
import { CLUSTERS, SITE_NAME } from "@/lib/site";
import { triggerOpenChat } from "@/lib/chat-constants";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5dfd6] bg-[#f8f6f2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e293b] text-white shadow-sm transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="8" height="8" rx="1" />
              <rect x="13" y="3" width="8" height="8" rx="1" />
              <rect x="3" y="13" width="8" height="8" rx="1" />
              <rect x="13" y="13" width="8" height="8" rx="1" stroke="#e07a5f" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-[#16181a]">
              {SITE_NAME}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#525860]">
              Tile Box Math &amp; Tool Reviews
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary Navigation">
          <Link href="/#calculator" className="text-sm font-medium text-[#16181a] hover:text-[#b84a27] transition-colors">
            Box Calculator
          </Link>
          <Link href="/category/manual-tile-cutters/" className="text-sm font-medium text-[#16181a] hover:text-[#b84a27] transition-colors">
            Tile Cutters
          </Link>
          <Link href="/category/tile-leveling-systems/" className="text-sm font-medium text-[#16181a] hover:text-[#b84a27] transition-colors">
            Leveling Systems
          </Link>
          <Link href="/category/tile-spacers-alignment/" className="text-sm font-medium text-[#16181a] hover:text-[#b84a27] transition-colors">
            Spacers
          </Link>
          <Link href="/guides/" className="text-sm font-medium text-[#16181a] hover:text-[#b84a27] transition-colors">
            All Guides
          </Link>
          <Link href="/about/" className="text-sm font-medium text-[#16181a] hover:text-[#b84a27] transition-colors">
            Methodology
          </Link>
          <button
            type="button"
            onClick={() => triggerOpenChat()}
            className="rounded-lg bg-[#b84a27] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#93381b] transition-colors cursor-pointer"
          >
            Ask Tile AI
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-[#d6cfc4] p-2 text-[#16181a] md:hidden"
          aria-label="Toggle Menu"
          aria-expanded={open}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-[#e5dfd6] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2.5 text-sm">
            <Link href="/#calculator" onClick={() => setOpen(false)} className="font-semibold text-[#b84a27]">
              Tile Box &amp; Waste Calculator
            </Link>
            <Link href="/guides/" onClick={() => setOpen(false)} className="font-medium text-[#16181a]">
              All 10 Category Hubs
            </Link>
            <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#efe9df]">
              {CLUSTERS.map((c) => (
                <Link
                  key={c.id}
                  href={`/category/${c.id}/`}
                  onClick={() => setOpen(false)}
                  className="rounded px-2 py-1 text-xs text-[#3f454d] hover:bg-[#f8f6f2]"
                >
                  {c.shortName}
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerOpenChat();
              }}
              className="mt-2 rounded-lg bg-[#b84a27] px-3 py-2 text-xs font-semibold text-white"
            >
              Ask Tile AI Assistant
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
