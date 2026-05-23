"use client";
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

export default function Screen07BHomeNewUser() {
  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ position: "absolute", top: 42, bottom: 83, left: 0, right: 0, overflowY: "auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px 16px" }}>
          <div>
            <div style={{ fontFamily: F, fontSize: 13, fontWeight: 500, color: C.textSecond }}>Bem-vindo ao</div>
            <div style={{ fontFamily: F, fontSize: 20, fontWeight: 800, color: C.textPrimary, marginTop: 1 }}>Jungle Berry 🌿</div>
          </div>
          <div style={{ width: 42, height: 42, borderRadius: 13, background: C.surface, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: C.textPrimary }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
          </div>
        </div>

        {/* Location */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "0 20px 16px" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
          <span style={{ fontFamily: F, fontSize: 13, fontWeight: 500, color: C.textSecond }}>Pinheiros, São Paulo</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="2.5" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
        </div>

        {/* Welcome banner */}
        <div style={{ padding: "0 20px 20px" }}>
          <div style={{ background: "linear-gradient(130deg, #2B0D16 0%, #511927 100%)", borderRadius: 20, padding: "20px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -24, top: -28, width: 110, height: 110, borderRadius: "50%", background: "rgba(244,230,198,0.06)" }} />
            <div style={{ position: "absolute", right: 20, bottom: -36, width: 70, height: 70, borderRadius: "50%", background: "rgba(207,96,58,0.12)" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "inline-flex", background: "rgba(207,96,58,0.25)", borderRadius: 99, padding: "3px 10px", marginBottom: 8 }}>
                <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: "#F4E6C6" }}>BEM-VINDO!</span>
              </div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: "#F4E6C6", lineHeight: 1.2, marginBottom: 6 }}>{"Sua jornada\ncomeça aqui 🎉"}</div>
              <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.7)", marginBottom: 14 }}>50 pontos de bônus já creditados na sua conta</div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 12, padding: "9px 16px", boxShadow: "0 4px 14px rgba(207,96,58,0.4)" }}>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#F4E6C6" }}>Fazer primeiro pedido</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2.2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Clube — Bronze */}
        <div style={{ padding: "0 20px 20px" }}>
          <SectionHeader title="Seu clube" action="Ver detalhes" />
          <div style={{ background: C.surface, borderRadius: 16, padding: "14px 16px", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 14 }}>
            <TierBadge tier="Bronze" size={46} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <div>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary }}>Bronze</span>
                  <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: "#CD7F32", marginLeft: 6 }}>1× pontos</span>
                </div>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: C.acaiMedium }}>50 pts</span>
              </div>
              <div style={{ margin: "7px 0 4px", width: "100%", height: 6, background: "#EDE0D0", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ width: "5%", height: "100%", background: "linear-gradient(90deg, #CF603A, #D97050)", borderRadius: 99 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: F, fontSize: 11, color: C.textMuted }}>Bônus de boas-vindas ✓</span>
                <span style={{ fontFamily: F, fontSize: 11, color: C.textSecond }}>950 pts para Silver</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cupons */}
        <div style={{ paddingBottom: 20 }}>
          <div style={{ padding: "0 20px" }}><SectionHeader title="Seus cupons ativos" action="Ver todos" /></div>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 20px 4px", scrollbarWidth: "none" }}>
            <div style={{ minWidth: 160, borderRadius: 14, overflow: "hidden", flexShrink: 0, border: `1px solid ${C.border}` }}>
              <div style={{ background: C.terra, padding: "12px 14px 10px" }}>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: 14, color: "#F4E6C6", letterSpacing: 0.5 }}>BEMVINDO5</div>
                <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: "rgba(244,230,198,0.75)", marginTop: 2 }}>R$ 5,00 off</div>
              </div>
              <div style={{ background: C.surface, padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: F, fontSize: 10, color: C.textMuted }}>Válido até 28 mai</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
              </div>
            </div>
            <div style={{ minWidth: 160, borderRadius: 14, border: `1.5px dashed ${C.border}`, flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "16px 14px", gap: 6, background: "rgba(255,255,255,0.5)" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="1.6" strokeLinecap="round"><path d="M9 15l6-6" /><circle cx="9.5" cy="9.5" r="0.5" fill={C.textMuted} /><circle cx="14.5" cy="14.5" r="0.5" fill={C.textMuted} /><path d="M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 0 0 2v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1a1 1 0 0 0 0-2z" /></svg>
              <span style={{ fontFamily: F, fontSize: 11, color: C.textMuted, textAlign: "center", lineHeight: 1.4 }}>Mais cupons após o primeiro pedido</span>
            </div>
          </div>
        </div>

        {/* Cardápio */}
        <div style={{ paddingBottom: 12 }}>
          <div style={{ padding: "0 20px" }}><SectionHeader title="Explore o cardápio" action="Ver tudo" /></div>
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
