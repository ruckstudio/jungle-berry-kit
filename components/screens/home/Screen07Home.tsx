"use client";
import { useState, useEffect } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { TabBar } from "@/components/ui/ScreenPrimitives";

function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
      <span style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary }}>{title}</span>
      {action && (
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.acaiLight }}>{action}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="2.2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
        </div>
      )}
    </div>
  );
}

function ProductThumb() {
  return (
    <div style={{ width: "100%", height: 108, background: "repeating-linear-gradient(-45deg, #F4E6C6 0px, #F4E6C6 8px, #EDD8B4 8px, #EDD8B4 16px)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "12px 12px 0 0" }}>
      <span style={{ fontFamily: "monospace", fontSize: 9, color: C.textMuted }}>foto</span>
    </div>
  );
}

function TierBadge({ tier, size = 44 }: { tier: "Bronze" | "Silver" | "Gold"; size?: number }) {
  const cfg = { Bronze: { bg: "#CD7F32", l: "B" }, Silver: { bg: "#9B9EA8", l: "S" }, Gold: { bg: "#D4A017", l: "G" } };
  const t = cfg[tier];
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, ${t.bg}dd, ${t.bg})`, border: `2px solid ${t.bg}55`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 2px 8px ${t.bg}55` }}>
      <span style={{ fontFamily: F, fontWeight: 800, fontSize: size * 0.38, color: "#fff" }}>{t.l}</span>
    </div>
  );
}

const products = [
  { name: "Tigela Tradicional", price: "R$ 24,90", tag: "+ pedido" },
  { name: "Tigela Premium", price: "R$ 32,90", tag: null },
  { name: "Tigela Tropical", price: "R$ 29,90", tag: "Novo" },
  { name: "Smoothie Açaí", price: "R$ 18,90", tag: null },
];

export default function Screen07Home() {
  const [bannerIdx, setBannerIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setBannerIdx(i => (i + 1) % 3), 3000);
    return () => clearInterval(t);
  }, []);

  const banners = [
    { bg: "linear-gradient(130deg, #A83352 0%, #912942 100%)", tag: "OFERTA DO DIA", title: "Ganhe 2× pontos\nhoje!", sub: "Válido até meia-noite · todos os pedidos", cta: "Ver oferta" },
    { bg: "linear-gradient(130deg, #3A4A1A 0%, #69703D 100%)", tag: "NOVO NO CARDÁPIO", title: "Tigela Tropical\nchegou!", sub: "Manga + maracujá + granola de coco · R$ 29,90", cta: "Conhecer" },
    { bg: "linear-gradient(130deg, #8A3820 0%, #CF603A 100%)", tag: "SEU CUPOM ATIVO", title: "BEMVINDO5\nR$ 5 off", sub: "Use no seu próximo pedido · válido 7 dias", cta: "Usar agora" },
  ];

  const banner = banners[bannerIdx];

  const coupons = [
    { code: "BEMVINDO5", desc: "R$ 5,00 off", expires: "28 mai", color: C.terra, textC: "#F4E6C6" },
    { code: "CLUBEJB", desc: "1.2× pontos", expires: "30 mai", color: C.acaiMedium, textC: "#F4E6C6" },
    { code: "FRETE0", desc: "Frete grátis", expires: "25 mai", color: C.floresta, textC: "#F4E6C6" },
  ];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ position: "absolute", top: 42, bottom: 83, left: 0, right: 0, overflowY: "auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px 16px" }}>
          <div>
            <div style={{ fontFamily: F, fontSize: 13, fontWeight: 500, color: C.textSecond }}>Boa tarde 👋</div>
            <div style={{ fontFamily: F, fontSize: 20, fontWeight: 800, color: C.textPrimary, marginTop: 1 }}>João Silva</div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ width: 42, height: 42, borderRadius: 13, background: C.surface, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: C.textPrimary }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
            </div>
            <div style={{ position: "absolute", top: 9, right: 9, width: 8, height: 8, borderRadius: "50%", background: "#E53935", border: `2px solid ${C.bg}` }} />
          </div>
        </div>

        {/* Location */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "0 20px 16px" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
          <span style={{ fontFamily: F, fontSize: 13, fontWeight: 500, color: C.textSecond }}>Pinheiros, São Paulo</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="2.5" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
        </div>

        {/* Banner */}
        <div style={{ padding: "0 20px 20px" }}>
          <div style={{ background: banner.bg, borderRadius: 20, padding: "20px", position: "relative", overflow: "hidden", transition: "background 0.4s ease" }}>
            <div style={{ position: "absolute", right: -24, top: -28, width: 110, height: 110, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
            <div style={{ position: "absolute", right: 20, bottom: -36, width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.07)" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.18)", borderRadius: 99, padding: "3px 10px", marginBottom: 8 }}>
                <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: "rgba(244,230,198,0.9)" }}>{banner.tag}</span>
              </div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: "#F4E6C6", lineHeight: 1.2, whiteSpace: "pre-line", marginBottom: 6 }}>{banner.title}</div>
              <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.75)", marginBottom: 14 }}>{banner.sub}</div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(0,0,0,0.15)", borderRadius: 99, padding: "7px 14px" }}>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#F4E6C6" }}>{banner.cta}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2.2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
              </div>
            </div>
            <div style={{ position: "absolute", bottom: 14, right: 16, display: "flex", gap: 5 }}>
              {[0, 1, 2].map(i => (
                <div key={i} onClick={() => setBannerIdx(i)} style={{ height: 5, borderRadius: 99, cursor: "pointer", transition: "all 0.3s", width: i === bannerIdx ? 18 : 6, background: i === bannerIdx ? "rgba(244,230,198,0.9)" : "rgba(244,230,198,0.35)" }} />
              ))}
            </div>
          </div>
        </div>

        {/* Clube */}
        <div style={{ padding: "0 20px 20px" }}>
          <SectionHeader title="Seu clube" action="Ver detalhes" />
          <div style={{ background: C.surface, borderRadius: 16, padding: "14px 16px", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 14 }}>
            <TierBadge tier="Silver" size={46} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <div>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary }}>Silver</span>
                  <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: "#9B9EA8", marginLeft: 6 }}>1.2× pontos</span>
                </div>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: C.acaiMedium }}>1.240 pts</span>
              </div>
              <div style={{ margin: "7px 0 4px", width: "100%", height: 6, background: "#EDE0D0", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ width: "62%", height: "100%", background: "linear-gradient(90deg, #CF603A, #D97050)", borderRadius: 99 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: F, fontSize: 11, color: C.textMuted }}>Saldo cashback: <strong style={{ color: C.textPrimary }}>R$ 4,50</strong></span>
                <span style={{ fontFamily: F, fontSize: 11, color: C.textSecond }}>760 pts para Gold</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cupons */}
        <div style={{ paddingBottom: 20 }}>
          <div style={{ padding: "0 20px" }}><SectionHeader title="Seus cupons ativos" action="Ver todos" /></div>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 20px 4px", scrollbarWidth: "none" }}>
            {coupons.map((c, i) => (
              <div key={i} style={{ minWidth: 140, borderRadius: 14, overflow: "hidden", flexShrink: 0, border: `1px solid ${C.border}` }}>
                <div style={{ background: c.color, padding: "12px 14px 10px" }}>
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 14, color: c.textC, letterSpacing: 0.5 }}>{c.code}</div>
                  <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: `${c.textC}BB`, marginTop: 2 }}>{c.desc}</div>
                </div>
                <div style={{ background: C.surface, padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: F, fontSize: 10, color: C.textMuted }}>Válido até {c.expires}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cardápio */}
        <div style={{ paddingBottom: 12 }}>
          <div style={{ padding: "0 20px" }}><SectionHeader title="Favoritos do cardápio" action="Ver tudo" /></div>
          <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "0 20px 4px", scrollbarWidth: "none" }}>
            {products.map((p, i) => (
              <div key={i} style={{ minWidth: 148, borderRadius: 16, background: C.surface, border: `1px solid ${C.border}`, overflow: "hidden", flexShrink: 0 }}>
                <div style={{ position: "relative" }}>
                  <ProductThumb />
                  {p.tag && (
                    <div style={{ position: "absolute", top: 8, left: 8, background: p.tag === "Novo" ? C.floresta : C.acaiMedium, borderRadius: 99, padding: "2px 8px" }}>
                      <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: "#F4E6C6" }}>{p.tag}</span>
                    </div>
                  )}
                </div>
                <div style={{ padding: "10px 12px 12px" }}>
                  <div style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: C.textPrimary, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: F, fontSize: 14, fontWeight: 800, color: C.textPrimary }}>{p.price}</span>
                    <div style={{ width: 30, height: 30, borderRadius: 10, background: `linear-gradient(145deg, #D97050, ${C.terra})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#F4E6C6", boxShadow: "0 3px 10px rgba(207,96,58,0.38)" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </div>
                  </div>
                  <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 4 }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.floresta} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                    <span style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: C.floresta }}>+{8 + i * 3} pts</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 20 }} />
      </div>

      <TabBar activeTab="home" />
    </div>
  );
}
