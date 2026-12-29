"use client";

import { useState, useEffect } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, HardDrive, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";

const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  de: { short: "DE", name: "Deutsch" },
  ar: { short: "AR", name: "العربية" },
  es: { short: "ES", name: "Español" },
  ru: { short: "RU", name: "Русский" },
};

export function MainNav() {
  const t = useTranslations("nav");
  const currentLocale = useLocale() as Locale;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const navLabel = (href: string) =>
    href === "/products"
      ? t("products")
      : href === "/solutions"
        ? t("solutions")
        : href === "/certifications"
          ? t("certifications")
          : t("contact");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        isScrolled
          ? "border-b border-white/[0.06] bg-zinc-950/85 backdrop-blur-2xl"
          : "bg-zinc-950/40 backdrop-blur-md"
      )}
    >
      <nav className="container flex h-16 items-center justify-between gap-3" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt="ExProof Engineering Center logo"
            width={34}
            height={34}
            className="h-8 w-8 rounded border border-amber-500/30 bg-amber-500/10 p-1 transition-transform duration-300 group-hover:scale-105"
            data-site-logo
          />
          <div className="flex flex-col">
            <span className="font-mono text-sm font-bold tracking-widest text-zinc-100">
              <span className="text-amber-500">EX</span>PROOF
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500">
              100EXCAM.COM
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3.5 py-2 font-mono text-xs tracking-wider transition-colors",
                  isActive ? "text-amber-500" : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                {navLabel(item.href)}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 bg-amber-500"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          <div className="mx-2 h-5 w-px bg-white/[0.08]" />

          {/* Language Switcher */}
          <div
            className="flex items-center gap-0.5 rounded-md border border-white/[0.08] bg-white/[0.02] p-0.5"
            role="navigation"
            aria-label="Language switcher"
          >
            <Globe className="mx-1.5 h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            {routing.locales.map((loc) => {
              const active = loc === currentLocale;
              return (
                <Link
                  key={loc}
                  href={pathname || "/"}
                  locale={loc}
                  hrefLang={loc}
                  lang={loc}
                  title={LOCALE_LABELS[loc].name}
                  className={cn(
                    "rounded px-2 py-1 font-mono text-[10px] font-semibold tracking-wider transition-colors",
                    active
                      ? "bg-amber-500/20 text-amber-400"
                      : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {LOCALE_LABELS[loc].short}
                </Link>
              );
            })}
          </div>

          <Link
            href="/contact"
            className="group relative ms-2 overflow-hidden rounded border border-amber-500/30 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-amber-500 transition-all hover:border-amber-500/60"
          >
            <span className="relative z-10 flex items-center gap-2">
              <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
              {t("getQuote")}
            </span>
            <div className="absolute inset-0 bg-amber-500/10 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded border border-white/[0.08] text-zinc-400 lg:hidden"
        >
          {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/[0.06] bg-zinc-950/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="container flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded px-4 py-3 font-mono text-xs tracking-wider transition-colors",
                    pathname === item.href
                      ? "bg-amber-500/10 text-amber-500"
                      : "text-zinc-400 hover:bg-white/[0.02] hover:text-zinc-200"
                  )}
                >
                  {navLabel(item.href)}
                </Link>
              ))}

              {/* Mobile Language Switcher */}
              <div className="mt-2 flex flex-wrap items-center gap-1.5 px-4 py-2">
                <Globe className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                {routing.locales.map((loc) => {
                  const active = loc === currentLocale;
                  return (
                    <Link
                      key={loc}
                      href={pathname || "/"}
                      locale={loc}
                      hrefLang={loc}
                      lang={loc}
                      className={cn(
                        "rounded border px-2.5 py-1 font-mono text-[11px] font-semibold",
                        active
                          ? "border-amber-500/40 bg-amber-500/15 text-amber-400"
                          : "border-white/[0.08] text-zinc-400 hover:text-zinc-100"
                      )}
                    >
                      {LOCALE_LABELS[loc].name}
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/contact"
                className="mt-2 flex items-center justify-center gap-2 rounded border border-amber-500/30 bg-amber-500/10 px-4 py-3 font-mono text-xs font-semibold tracking-wider text-amber-500"
              >
                <HardDrive className="h-4 w-4" aria-hidden="true" />
                {t("getQuote")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
