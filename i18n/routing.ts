import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // Overseas hazardous-area surveillance markets: English (default), German (DACH / EU ATEX),
  // Arabic (GCC / MENA oil, gas & hydrogen), Spanish (EU & Latin America), and Russian (CIS).
  locales: ["en", "de", "ar", "es", "ru"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
