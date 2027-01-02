/**
 * Locale-aware helpers for the first-two-paragraph product internal links.
 *
 * Each real product page, solution page and the ATEX guide carries one
 * product link in its first paragraph and one in its second paragraph. The
 * anchor is appended as a short suffix sentence so the original copy stays
 * byte-for-byte intact and no nested <a> is introduced.
 *
 * Targets are always real (priced) products — the 17 supplier-data-pending
 * placeholder housings (price 0) are neither link sources nor link targets.
 */

export interface InlineLinkDef {
  href: string;
  anchor: string;
}

export interface ProductLite {
  id: string;
  slug: string;
  name: string;
  category_keyword: string;
  category: string;
  price: number;
}

const PREFIX: Record<string, string> = {
  en: "Learn more about",
  de: "Mehr über",
  ar: "اعرف أكثر عن",
  es: "Más sobre",
  ru: "Подробнее о",
};

/** Suffix anchor: localised lead-in + product name + localised category keyword. */
export function inlineLink(locale: string, p: ProductLite): InlineLinkDef {
  const prefix = PREFIX[locale] ?? PREFIX.en;
  const keyword = p.category_keyword?.trim();
  return {
    href: `/products/${p.slug}`,
    anchor: keyword ? `${prefix} ${p.name} — ${keyword}` : `${prefix} ${p.name}`,
  };
}

/**
 * Pick up to `count` real product targets for a page.
 * Same-category products come first; the list is rotated by a stable seed
 * (current product id + locale) so inbound links spread across the catalog.
 */
export function siblingTargets<T extends ProductLite>(
  all: T[],
  selfId: string | null,
  locale: string,
  count = 2
): T[] {
  const real = all.filter((p) => p.price > 0 && p.id !== selfId);
  if (real.length === 0) return [];
  const self = selfId ? all.find((p) => p.id === selfId) : null;
  const sameCat = self ? real.filter((p) => p.category === self.category) : [];
  const rest = real.filter((p) => !sameCat.includes(p));
  const ordered = [...sameCat, ...rest];
  let seed = locale.length;
  for (let i = 0; i < (selfId ?? "guide").length; i++) {
    seed += (selfId ?? "guide").charCodeAt(i);
  }
  const start = seed % ordered.length;
  const out: T[] = [];
  for (let i = 0; i < ordered.length && out.length < count; i++) {
    out.push(ordered[(start + i) % ordered.length]);
  }
  return out;
}
