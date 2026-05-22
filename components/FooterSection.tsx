import { useTranslations } from "next-intl";

export default function FooterSection() {
  const t = useTranslations("footer");

  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sol/40 text-sm">
          <span>{t("made_with")}</span>
          <span className="text-terra">♥</span>
          <span>{t("in")}</span>
        </div>
        <span className="text-sol/20 text-xs">
          © 2026 Jungle Berry · {t("rights")}
        </span>
      </div>
    </footer>
  );
}
