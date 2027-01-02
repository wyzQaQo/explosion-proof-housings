import { Link } from "@/i18n/navigation";

/**
 * Inline suffix product link used in the first two paragraphs of product,
 * solution and guide pages. Server- and client-safe (no hooks).
 * The anchor text is fully localised by the caller (see lib/inline-links.ts).
 */
export function InlineProductLink({
  href,
  anchor,
}: {
  href: string;
  anchor: string;
}) {
  if (!anchor) return null;
  return (
    <Link
      href={href}
      className="font-sans text-[13px] font-semibold text-amber-500 underline decoration-amber-500/40 underline-offset-2 hover:text-amber-400"
    >
      {anchor}
    </Link>
  );
}
