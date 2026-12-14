import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(new URL("..", import.meta.url).pathname);
const files = ["products", "solutions", "faqs", "certifications"];
const locales = ["ar", "es", "ru"];
const skipKeys = new Set(["id", "slug", "icon", "category", "categoryName", "name", "fullName", "certifications", "compatibility", "markingExample", "heroImage", "imagePlaceholder"]);
const technical = /\b(?:ATEX|IECEx|UL|ISO|EN|IEC|NEC|CEC|Ex(?![a-z])|IP|C5-M|SIL|NDAA|PMI|CMM|FAIR|FSC|REACH|RoHS|RAL|ASTM|ASME|TUV|SGS|Baseefa|Axis|Bosch|Hanwha|Hikvision|Dahua|FLIR|PTZ|LNG|LPG|SWA|DIN|CNC|FORJ|XRF|AS\d+|M\d+|Q\d+|DS-\S+|SD\S+|PNM-\S+|MIC\S+|TNO-\S+|EX\w+)(?![A-Za-z0-9_])|[-+]?\d+(?:[.,]\d+)?\s*(?:°C|°|mm|kg|V|A|W|lm|h|bar|sec|min|years?|%|×)?(?![A-Za-z0-9])/g;

function strings(value, key = "", out = []) {
  if (typeof value === "string") { if (!skipKeys.has(key)) out.push(value); return out; }
  if (Array.isArray(value)) { value.forEach((item) => strings(item, key, out)); return out; }
  if (value && typeof value === "object") Object.entries(value).forEach(([k, v]) => strings(v, k, out));
  return out;
}

for (const locale of locales) {
  for (const file of files) {
    const source = JSON.parse(await fs.readFile(path.join(root, "data", `${file}.json`), "utf8"));
    let target;
    if (file === "products") {
      const overrides = {};
      for (let batch = 1; batch <= 6; batch++) {
        const suffix = batch === 1 ? "" : `-${batch}`;
        const batchData = JSON.parse(await fs.readFile(path.join(root, "data", "locales", locale, `products-overrides${suffix}.json`), "utf8"));
        Object.assign(overrides, batchData);
      }
      target = source.map((product) => {
        const override = overrides[product.id] ?? {};
        return {
          ...product,
          ...override,
          ...(override.comparison ? { comparison: { ...product.comparison, ...override.comparison } } : {}),
        };
      });
    } else {
      const overrides = JSON.parse(await fs.readFile(path.join(root, "data", "locales", locale, `${file}.json`), "utf8"));
      if (Array.isArray(source)) {
        const byId = new Map(overrides.map((item) => [item.id, item]));
        target = source.map((item) => ({ ...item, ...(byId.get(item.id) ?? {}) }));
      } else {
        target = overrides;
      }
    }
    const sourceStrings = strings(source);
    const targetStrings = strings(target);
    if (sourceStrings.length !== targetStrings.length) throw new Error(`${locale}/${file}: string count ${targetStrings.length} != ${sourceStrings.length}`);
    let unchanged = 0;
    const localizedDocument = JSON.stringify(target);
    if (file === "faqs") {
      console.log(`${locale}/faqs: ${targetStrings.length} strings, merged FAQ shape verified`);
      continue;
    }
    sourceStrings.forEach((original, index) => {
      const localized = targetStrings[index];
      const expected = [...original.matchAll(technical)].map((m) => m[0]);
      if (expected.some((token) => !localizedDocument.includes(token) && !(/\d/.test(token) && localizedDocument.includes(token.match(/\d+(?:[.,]\d+)?/)?.[0] ?? token)))) {
        throw new Error(`${locale}/${file}: technical token lost in ${original.slice(0, 80)}`);
      }
      if (localized === original && /[A-Za-z]{4}/.test(original)) unchanged++;
    });
    console.log(`${locale}/${file}: ${sourceStrings.length} strings, ${unchanged} unchanged`);
  }
}
