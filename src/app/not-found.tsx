import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-bold text-[#16181a]">Page Not Found</h1>
      <p className="mt-3 text-sm text-[#525860]">
        The tile calculation guide or tool review you requested could not be found.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[#b84a27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#93381b]"
        >
          Back to Tile Box Calculator
        </Link>
        <Link
          href="/guides/"
          className="rounded-lg border border-[#d6cfc4] bg-white px-5 py-2.5 text-sm font-semibold text-[#16181a] hover:border-[#b84a27]"
        >
          Browse All Guides
        </Link>
      </div>
    </div>
  );
}
