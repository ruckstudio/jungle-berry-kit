"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const sections = [
  {
    key: "onboarding",
    count: 5,
    color: "#912942",
    icon: "👤",
    slug: "1-onboarding-autenticacao",
  },
  {
    key: "home",
    count: 6,
    color: "#CF603A",
    icon: "🏠",
    slug: "2-home-descoberta",
  },
  {
    key: "order",
    count: 5,
    color: "#69703D",
    icon: "🥣",
    slug: "3-pedido-personalizacao",
  },
  {
    key: "checkout",
    count: 5,
    color: "#511927",
    icon: "💳",
    slug: "4-checkout-pagamento",
  },
  {
    key: "loyalty",
    count: 5,
    color: "#F4E6C6",
    icon: "⭐",
    slug: "5-fidelidade-pontos",
  },
  {
    key: "tracking",
    count: 4,
    color: "#2B0D16",
    icon: "📍",
    slug: "6-rastreio-entrega",
  },
  {
    key: "profile",
    count: 5,
    color: "#912942",
    icon: "🪪",
    slug: "7-perfil-historico",
  },
  {
    key: "admin",
    count: 5,
    color: "#69703D",
    icon: "📊",
    slug: "8-painel-admin",
  },
];

export default function ScreensSection() {
  const t = useTranslations("screens");
  const ts = useTranslations("screens.sections");

  return (
    <section id="screens" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="inline-flex items-center gap-2 text-terra text-xs font-medium tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-terra" />
            {t("title")}
          </span>
          <h2
            className="text-5xl sm:text-6xl font-display text-sol leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t("subtitle")}
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sections.map(({ key, count, color, icon }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative bg-acai-medium/30 hover:bg-acai-medium/50 border border-white/5 hover:border-white/10 rounded-2xl p-6 cursor-pointer transition-all duration-300"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
                style={{ backgroundColor: color + "33" }}
              >
                {icon}
              </div>
              <h3 className="text-sol font-medium text-sm leading-snug mb-2">
                {ts(key as "onboarding" | "home" | "order" | "checkout" | "loyalty" | "tracking" | "profile" | "admin")}
              </h3>
              <span className="text-sol/30 text-xs">{count} telas</span>

              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: color }}
              />
            </motion.div>
          ))}
        </div>

        {/* Total count */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <span className="text-sol/30 text-sm">
            40 telas · 8 seções · 6 fluxos completos
          </span>
        </motion.div>
      </div>
    </section>
  );
}
