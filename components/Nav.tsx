"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useRouter } from "@/i18n/navigation";

export default function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function toggleLocale() {
    const next = locale === "pt-BR" ? "en" : "pt-BR";
    router.push(pathname, { locale: next });
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-acai-dark/80 backdrop-blur-md border-b border-white/5">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 80 80" fill="none" className="shrink-0">
            <circle cx="40" cy="48" r="28" fill="#912942" />
            <path d="M40 20C40 20 32 28 32 36C32 44 36 48 40 48C44 48 48 44 48 36C48 28 40 20 40 20Z" fill="#2B0D16" />
            <circle cx="33" cy="46" r="5" fill="#F4E6C6" />
            <circle cx="47" cy="46" r="5" fill="#F4E6C6" />
            <circle cx="33" cy="47" r="2.5" fill="#2B0D16" />
            <circle cx="47" cy="47" r="2.5" fill="#2B0D16" />
          </svg>
          <span
            className="text-sol font-display text-xl tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Jungle Berry
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="#brand"
            className="text-sol/70 hover:text-sol text-sm transition-colors hidden sm:block"
          >
            {t("brand")}
          </Link>
          <Link
            href="#product"
            className="text-sol/70 hover:text-sol text-sm transition-colors hidden sm:block"
          >
            {t("product")}
          </Link>
          <Link
            href="#screens"
            className="text-sol/70 hover:text-sol text-sm transition-colors hidden sm:block"
          >
            {t("screens")}
          </Link>
          <button
            onClick={toggleLocale}
            className="text-xs font-medium px-3 py-1.5 rounded-full border border-sol/20 text-sol/70 hover:text-sol hover:border-sol/40 transition-colors"
          >
            {t("lang")}
          </button>
        </div>
      </nav>
    </header>
  );
}
