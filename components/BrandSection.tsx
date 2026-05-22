"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";

const palette = [
  { name: "Açaí Dark", hex: "#2B0D16", class: "bg-[#2B0D16]", border: "border-white/10" },
  { name: "Açaí Medium", hex: "#511927", class: "bg-[#511927]", border: "border-white/10" },
  { name: "Açaí Light", hex: "#912942", class: "bg-[#912942]", border: "border-white/10" },
  { name: "Sol", hex: "#F4E6C6", class: "bg-[#F4E6C6]", border: "border-black/10" },
  { name: "Floresta", hex: "#69703D", class: "bg-[#69703D]", border: "border-white/10" },
  { name: "Terra", hex: "#CF603A", class: "bg-[#CF603A]", border: "border-white/10" },
];

const logos = [
  { src: "/assets/brand/logo-horizontal-white.png", label: "Horizontal · Claro" },
  { src: "/assets/brand/logo-stacked-white.png", label: "Empilhado · Claro" },
  { src: "/assets/brand/logo-horizontal-dark.png", label: "Horizontal · Escuro", bg: "bg-white" },
  { src: "/assets/brand/logo-stacked-dark.png", label: "Empilhado · Escuro", bg: "bg-white" },
];

export default function BrandSection() {
  const t = useTranslations("brand");

  return (
    <section id="brand" className="py-32 bg-acai-medium/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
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
          <p className="mt-4 text-sol/60 text-lg max-w-2xl leading-relaxed">
            {t("description")}
          </p>
        </motion.div>

        {/* Color Palette */}
        <div className="mb-20">
          <h3 className="text-sol/40 text-xs font-medium tracking-widest uppercase mb-6">
            {t("palette_title")}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {palette.map(({ name, hex, class: bg, border }) => (
              <motion.div
                key={hex}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`${bg} rounded-2xl aspect-square flex flex-col justify-end p-4 border ${border}`}
              >
                <span className="text-xs font-medium text-inherit mix-blend-difference opacity-70">
                  {name}
                </span>
                <span className="text-xs font-mono text-inherit mix-blend-difference opacity-50">
                  {hex}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Logo System */}
        <div className="mb-20">
          <h3 className="text-sol/40 text-xs font-medium tracking-widest uppercase mb-6">
            {t("logo_title")}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {logos.map(({ src, label, bg }) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`relative rounded-2xl overflow-hidden aspect-video flex items-center justify-center ${bg || "bg-acai-medium"} border border-white/5`}
              >
                <Image
                  src={src}
                  alt={`Jungle Berry logo — ${label}`}
                  fill
                  className="object-contain p-10"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <span className="absolute bottom-4 left-4 text-xs text-white/40 tracking-wide">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div>
          <h3 className="text-sol/40 text-xs font-medium tracking-widest uppercase mb-6">
            {t("typography_title")}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-acai-medium/40 rounded-2xl p-8 border border-white/5">
              <span className="text-sol/40 text-xs tracking-widest uppercase">Display</span>
              <p
                className="text-5xl text-sol mt-4 leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Cal Sans
              </p>
              <p className="text-sol/40 text-sm mt-3">
                A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
              </p>
            </div>
            <div className="bg-acai-medium/40 rounded-2xl p-8 border border-white/5">
              <span className="text-sol/40 text-xs tracking-widest uppercase">Body</span>
              <p className="text-5xl text-sol mt-4 leading-tight font-body">Inter</p>
              <p className="text-sol/40 text-sm mt-3 font-body">
                a b c d e f g h i j k l m n o p q r s t u v w x y z
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
