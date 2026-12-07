import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // Explosion-proof surveillance exports heaviest to Middle-East oil & gas
  // (ar), Russia (ru) and Latin America (es); English stays the procurement
  // default.
  locales: ["en", "ar", "ru", "es"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
