"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background illustration */}
      <div className="absolute inset-0">
        <Image
          src="/assets/brand/hero-illustration.png"
          alt="Jungle Berry — watercolor illustration of the Amazon"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-acai-dark/60 via-acai-dark/20 to-acai-dark" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-terra text-xs font-medium tracking-widest uppercase mb-6">
            <span className="w-8 h-px bg-terra" />
            {t("eyebrow")}
          </span>

          <h1
            className="text-7xl sm:text-8xl lg:text-9xl font-display text-sol leading-none tracking-tight mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t("title")}
          </h1>

          <p className="text-sol/50 text-lg sm:text-xl font-body mb-8 tracking-widest uppercase">
            {t("subtitle")}
          </p>

          <p className="text-sol/80 text-lg sm:text-xl leading-relaxed max-w-2xl mb-12">
            {t("description")}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#screens"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-acai-light text-sol rounded-full font-medium hover:bg-acai-light/90 transition-colors"
            >
              {t("cta_primary")}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="#brand"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-sol/20 text-sol/80 rounded-full font-medium hover:border-sol/40 hover:text-sol transition-colors"
            >
              {t("cta_secondary")}
            </Link>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 pt-8 border-t border-sol/10 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl"
        >
          {[
            { value: "40", label: "Telas" },
            { value: "8", label: "Seções" },
            { value: "6", label: "Fluxos" },
            { value: "2026", label: "Ano" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div
                className="text-4xl font-display text-sol leading-none"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {value}
              </div>
              <div className="text-sol/50 text-sm mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-sol/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-sol/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
