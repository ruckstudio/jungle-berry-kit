"use client";

import Link from "next/link";
import { F } from "@/lib/brand";

const sections = [
  {
    number: "01–06",
    slug: "onboarding",
    title: "Onboarding & Autenticação",
    description: "Splash, carrossel de benefícios, login, cadastro com autocomplete ViaCEP, recuperação de senha e ativação de biometria.",
    screens: 6,
    accent: "#912942",
    access: "Público",
  },
  {
    number: "07",
    slug: "home",
    title: "Tab Home",
    description: "Hub de engajamento com banners rotativos gerenciados pelo admin, card de nível, cupons ativos e FAB central para pedido.",
    screens: 2,
    accent: "#CF603A",
    access: "Autenticada",
  },
  {
    number: "08–17",
    slug: "order",
    title: "Fluxo de Pedido",
    description: "7 etapas lineares — modo, loja, endereço, cardápio, detalhe, sacola, pagamento, confirmação, rastreamento e PIX.",
    screens: 10,
    accent: "#D97050",
    access: "Público + Autenticada",
  },
  {
    number: "18–19",
    slug: "coupons",
    title: "Tab Cupons",
    description: "Carteira unificada com abas Todos / Ativos / Expirados, tags de origem e visualização completa de regras por cupom.",
    screens: 2,
    accent: "#69703D",
    access: "Autenticada",
  },
  {
    number: "20–24",
    slug: "loyalty",
    title: "Tab Clube",
    description: "Dashboard de fidelidade com níveis Bronze → Platinum, extrato de pontos, catálogo de resgate, conquistas e cupons exclusivos.",
    screens: 5,
    accent: "#A8781A",
    access: "Autenticada",
  },
  {
    number: "25–31",
    slug: "profile",
    title: "Tab Perfil",
    description: "Perfil principal, dados pessoais, endereços com autocomplete, histórico de pedidos, notificações, suporte e FAQ.",
    screens: 7,
    accent: "#912942",
    access: "Autenticada",
  },
  {
    number: "32–33",
    slug: "geo",
    title: "Geolocalização",
    description: "Mapa de lojas com pins interativos, bottom sheet com card de loja, toggle mapa/lista e detalhe completo de unidade.",
    screens: 2,
    accent: "#4A8CC2",
    access: "Público",
  },
  {
    number: "34–40",
    slug: "admin",
    title: "Painel Admin",
    description: "Dashboard operacional, gestão de lojas, cardápio, cupons, banners, fila de pedidos em tempo real e relatórios de fidelidade.",
    screens: 7,
    accent: "#69703D",
    access: "Admin",
  },
];

const accessColor = (access: string) => {
  if (access === "Admin") return { bg: "rgba(105,112,61,0.18)", color: "#A8B87A" };
  if (access === "Público") return { bg: "rgba(79,140,210,0.18)", color: "#7AABDE" };
  if (access === "Público + Autenticada") return { bg: "rgba(79,140,210,0.14)", color: "#7AABDE" };
  return { bg: "rgba(145,41,66,0.18)", color: "#C97090" };
};

export default function ScreensIndexPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#120608", fontFamily: F }}>

      {/* ── Nav ── */}
      <nav style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "0 40px",
        height: 60,
        background: "rgba(18,6,8,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
            <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
          </svg>
          <span style={{ fontFamily: F, fontSize: 13, color: "rgba(255,255,255,0.45)", fontWeight: 600 }}>
            Case Study
          </span>
        </Link>
        <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 13 }}>/</span>
        <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>
          Telas
        </span>
      </nav>

      {/* ── Header ── */}
      <div style={{ padding: "72px 80px 56px" }}>
        <p style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: "rgba(145,41,66,0.8)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 16 }}>
          40 telas · 8 seções
        </p>
        <h1 style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: "#fff", margin: "0 0 20px", letterSpacing: "-1.5px", lineHeight: 1.05 }}>
          Screens
        </h1>
        <p style={{ fontFamily: F, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", margin: 0, maxWidth: 520 }}>
          Protótipos de alta fidelidade de todo o ecossistema digital — app mobile e painel admin — construídos a partir do design HTML original.
        </p>
      </div>

      {/* ── Grid ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: 16,
        padding: "0 80px 100px",
      }}>
        {sections.map(s => {
          const chip = accessColor(s.access);
          return (
            <Link
              key={s.slug}
              href={`/screens/${s.slug}`}
              style={{ textDecoration: "none" }}
            >
              <div style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20,
                padding: "28px 32px",
                cursor: "pointer",
                transition: "all 0.22s ease",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                height: "100%",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.055)";
                (e.currentTarget as HTMLDivElement).style.borderColor = `${s.accent}40`;
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
              >
                {/* Top row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 700, color: s.accent, opacity: 0.85, letterSpacing: "0.5px" }}>
                    {s.number}
                  </span>
                  <div style={{ background: chip.bg, borderRadius: 99, padding: "3px 10px" }}>
                    <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: chip.color }}>
                      {s.access}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: "#fff", letterSpacing: "-0.3px", lineHeight: 1.2 }}>
                  {s.title}
                </div>

                {/* Description */}
                <p style={{ fontFamily: F, fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.42)", margin: 0, flex: 1 }}>
                  {s.description}
                </p>

                {/* Footer */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                  <span style={{ fontFamily: F, fontSize: 12, color: "rgba(255,255,255,0.25)", fontWeight: 600 }}>
                    {s.screens} {s.screens === 1 ? "tela" : "telas"}
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: s.accent, opacity: 0.8 }}>
                      Ver seção
                    </span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={s.accent} strokeWidth="2.5" strokeLinecap="round" style={{ opacity: 0.8 }}>
                      <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
