"use client";

import Link from "next/link";
import Image from "next/image";
import { F, C, G } from "@/lib/brand";

const palette = [
  { name: "Açaí Dark",   hex: C.acaiDark,   label: "acaiDark",   usage: "Fundo profundo, texto sobre claro" },
  { name: "Açaí Medium", hex: C.acaiMedium,  label: "acaiMedium", usage: "Superfícies escuras, nav ativo" },
  { name: "Açaí Light",  hex: C.acaiLight,   label: "acaiLight",  usage: "CTAs, links, destaque primário" },
  { name: "Sol",         hex: C.sol,         label: "sol",        usage: "Texto sobre fundo escuro" },
  { name: "Floresta",    hex: C.floresta,    label: "floresta",   usage: "Sucesso, badges de pontos, clube" },
  { name: "Terra",       hex: C.terra,       label: "terra",      usage: "CTA secundário, ações de edição" },
];

const uiTokens = [
  { name: "Background", hex: C.bg,          label: "bg",          usage: "Fundo das telas mobile" },
  { name: "Surface",    hex: C.surface,     label: "surface",     usage: "Cards, inputs, modais" },
  { name: "Border",     hex: C.border,      label: "border",      usage: "Divisores, bordas de input" },
  { name: "Text Primary", hex: C.textPrimary, label: "textPrimary", usage: "Títulos e textos principais" },
  { name: "Text Second",  hex: C.textSecond,  label: "textSecond",  usage: "Labels de campo, subtítulos" },
  { name: "Text Muted",   hex: C.textMuted,   label: "textMuted",   usage: "Metadados, timestamps" },
];

const tints = [
  { name: "Purple Light", hex: C.purpleLight, label: "purpleLight", usage: "Badges de endereço padrão" },
  { name: "Green Light",  hex: C.greenLight,  label: "greenLight",  usage: "Badges de status concluído" },
  { name: "Sol Mid",      hex: C.solMid,      label: "solMid",      usage: "Borda dourada de nível Gold" },
];

const gradients = [
  { name: "Terra", value: G.terra, label: "terra", usage: "CTA principal (salvar, confirmar)" },
  { name: "Açaí",  value: G.acai,  label: "acai",  usage: "Hero, splash, banners" },
  { name: "Dark",  value: G.dark,  label: "dark",  usage: "Logout, ações destrutivas" },
];

const typeScale = [
  { name: "Display", size: 28, weight: 800, sample: "Tigela Premium" },
  { name: "Title",   size: 20, weight: 700, sample: "Meus pedidos" },
  { name: "Body",    size: 15, weight: 400, sample: "Açaí com granola e mel" },
  { name: "Label",   size: 12, weight: 600, sample: "PONTOS DO MÊS" },
  { name: "Caption", size: 11, weight: 500, sample: "Válido até 30 jun 2025" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 72 }}>
      <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: "#fff", margin: "0 0 28px", letterSpacing: "-0.4px" }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

function SwatchRow({ tokens }: { tokens: { name: string; hex: string; label: string; usage: string }[] }) {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {tokens.map(t => (
        <div key={t.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, overflow: "hidden", width: 160, flexShrink: 0 }}>
          <div style={{ height: 80, background: t.hex }} />
          <div style={{ padding: "12px 14px" }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 13, color: "#fff", marginBottom: 2 }}>{t.name}</div>
            <div style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>{t.hex}</div>
            <div style={{ fontFamily: F, fontSize: 11, color: "rgba(255,255,255,0.3)", lineHeight: 1.5 }}>{t.usage}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BrandPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#120608", fontFamily: F }}>

      {/* ── Nav ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        display: "flex", alignItems: "center", gap: 16,
        padding: "0 40px", height: 60,
        background: "rgba(18,6,8,0.85)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
            <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
          </svg>
          <span style={{ fontFamily: F, fontSize: 13, color: "rgba(255,255,255,0.45)", fontWeight: 600 }}>Case Study</span>
        </Link>
        <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 13 }}>/</span>
        <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>Brand</span>
      </nav>

      <div style={{ padding: "72px 80px 100px", maxWidth: 1200 }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: "rgba(145,41,66,0.8)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 16 }}>
            Identidade Visual
          </p>
          <h1 style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: "#fff", margin: "0 0 20px", letterSpacing: "-1.5px", lineHeight: 1.05 }}>
            Brand
          </h1>
          <p style={{ fontFamily: F, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", margin: 0, maxWidth: 520 }}>
            Sistema de design completo do Jungle Berry — paleta, tipografia, gradientes e tokens de UI. Uma única fonte da verdade usada em todos os 40 protótipos de tela.
          </p>
        </div>

        {/* ── Logo ── */}
        <Section title="Logo">
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[
              { src: "/assets/brand/logo-horizontal-white.png", bg: C.acaiDark,   label: "Horizontal · White" },
              { src: "/assets/brand/logo-stacked-white.png",    bg: C.acaiMedium, label: "Stacked · White" },
              { src: "/assets/brand/logo-horizontal-dark.png",  bg: C.sol,        label: "Horizontal · Dark" },
              { src: "/assets/brand/logo-stacked-dark.png",     bg: C.sol,        label: "Stacked · Dark" },
              { src: "/assets/brand/logo-outline-white.png",    bg: C.acaiDark,   label: "Outline · White" },
            ].map(l => (
              <div key={l.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, overflow: "hidden", flexShrink: 0 }}>
                <div style={{ background: l.bg, width: 220, height: 120, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
                  <Image src={l.src} alt={l.label} width={160} height={72} style={{ objectFit: "contain", maxWidth: "100%", maxHeight: "100%" }} />
                </div>
                <div style={{ padding: "10px 14px" }}>
                  <span style={{ fontFamily: F, fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>{l.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Core palette ── */}
        <Section title="Paleta Principal">
          <SwatchRow tokens={palette} />
        </Section>

        {/* ── UI tokens ── */}
        <Section title="Tokens de Interface">
          <SwatchRow tokens={uiTokens} />
        </Section>

        {/* ── Tints ── */}
        <Section title="Tints">
          <SwatchRow tokens={tints} />
        </Section>

        {/* ── Gradients ── */}
        <Section title="Gradientes">
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {gradients.map(g => (
              <div key={g.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, overflow: "hidden", width: 220, flexShrink: 0 }}>
                <div style={{ height: 80, background: g.value, borderRadius: "14px 14px 0 0" }} />
                <div style={{ padding: "12px 14px" }}>
                  <div style={{ fontFamily: F, fontWeight: 700, fontSize: 13, color: "#fff", marginBottom: 2 }}>G.{g.label}</div>
                  <div style={{ fontFamily: F, fontSize: 11, color: "rgba(255,255,255,0.3)", lineHeight: 1.5 }}>{g.usage}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Typography ── */}
        <Section title="Tipografia — Plus Jakarta Sans">
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {typeScale.map((t, i) => (
              <div key={t.name} style={{
                display: "flex", alignItems: "center", gap: 32,
                padding: "20px 24px",
                background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
                borderRadius: 10,
              }}>
                <div style={{ minWidth: 80 }}>
                  <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                    {t.name}
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontFamily: F, fontSize: t.size, fontWeight: t.weight, color: "#fff", letterSpacing: t.size >= 20 ? "-0.3px" : 0 }}>
                    {t.sample}
                  </span>
                </div>
                <div style={{ textAlign: "right", minWidth: 100 }}>
                  <span style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>
                    {t.size}px / {t.weight}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Screen dims ── */}
        <Section title="Dimensões de Referência">
          <div style={{ display: "flex", gap: 16 }}>
            {[
              { label: "Mobile", w: 390, h: 844, note: "iPhone 14 Pro (logical px)" },
              { label: "Admin",  w: 1440, h: 900, note: "Web 1440p · scale 0.55 para preview" },
            ].map(d => (
              <div key={d.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "20px 24px", flex: 1 }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: "#fff", marginBottom: 8 }}>{d.label}</div>
                <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 24, color: C.acaiLight, marginBottom: 6 }}>
                  {d.w} × {d.h}
                </div>
                <div style={{ fontFamily: F, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{d.note}</div>
              </div>
            ))}
          </div>
        </Section>

      </div>
    </div>
  );
}
