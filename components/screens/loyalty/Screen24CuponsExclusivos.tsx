"use client";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const silverCoupons = [
  { code: "SILVER10", value: "10% off", sub: "Exclusivo Silver · pedido mín. R$ 30", expires: "30 mai", color: C.acaiMedium },
  { code: "PONTOX2", value: "2× pontos", sub: "Fins de semana · este mês", expires: "31 mai", color: "#8B6030" },
  { code: "TOPFREE", value: "Topping grátis", sub: "1 topping à escolha", expires: "25 mai", color: C.floresta },
];

const goldCoupons = [
  { code: "GOLD15", value: "15% off", sub: "Exclusive Gold" },
  { code: "FRETEVIP", value: "Frete sempre grátis", sub: "Sem limite de pedidos" },
];

export default function Screen24CuponsExclusivos() {
  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Ofertas do Clube</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>Benefícios do seu nível</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #B0B3BEdd, #9B9EA8)", border: "2px solid rgba(155,158,168,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: F, fontWeight: 800, fontSize: 12, color: "#fff" }}>S</span>
          </div>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary }}>Benefícios Silver</span>
          <div style={{ flex: 1 }} />
          <div style={{ background: C.purpleLight, borderRadius: 99, padding: "4px 10px" }}>
            <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: C.acaiLight }}>3 ativos</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
          {silverCoupons.map((c, i) => (
            <div key={i} style={{ background: C.surface, borderRadius: 16, overflow: "hidden", border: `1px solid ${C.border}`, display: "flex" }}>
              <div style={{ width: 8, background: c.color, flexShrink: 0 }} />
              <div style={{ flex: 1, padding: "14px 16px 14px 14px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
                  <div>
                    <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 16, color: C.textPrimary, letterSpacing: 1 }}>{c.code}</div>
                    <div style={{ fontFamily: F, fontWeight: 800, fontSize: 14, color: c.color, marginTop: 1 }}>{c.value}</div>
                  </div>
                  <div style={{ background: C.purpleLight, borderRadius: 99, padding: "3px 8px" }}>
                    <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: C.acaiLight }}>Silver</span>
                  </div>
                </div>
                <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginBottom: 4 }}>{c.sub}</div>
                <div style={{ fontFamily: F, fontSize: 11, color: C.textMuted }}>Válido até {c.expires}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Gold locked */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #D4A017dd, #D4A017)", border: "2px solid rgba(212,160,23,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: F, fontWeight: 800, fontSize: 10, color: "#fff" }}>G</span>
            </div>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: C.textSecond }}>Desbloqueie com Gold</span>
            <div style={{ flex: 1 }} />
            <div style={{ background: "#FFF8E0", borderRadius: 99, padding: "3px 8px", border: "1px solid rgba(212,160,23,0.2)" }}>
              <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: "#8A6010" }}>760 pts</span>
            </div>
          </div>

          <div style={{ background: "#FFF8E0", borderRadius: 16, padding: "14px", border: "1px solid rgba(212,160,23,0.25)", marginBottom: 10, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(255,248,224,0.6)", backdropFilter: "blur(2px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#D4A017", borderRadius: 12, padding: "8px 16px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
                <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: "#fff" }}>Bloqueado · Gold</span>
              </div>
            </div>
            <div style={{ opacity: 0.35 }}>
              {goldCoupons.map((c, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: i < 1 ? 10 : 0 }}>
                  <div>
                    <div style={{ fontFamily: "monospace", fontSize: 14, fontWeight: 700, color: C.textPrimary }}>{c.code}</div>
                    <div style={{ fontFamily: F, fontSize: 12, color: "#8A6010" }}>{c.value}</div>
                  </div>
                  <div style={{ fontFamily: F, fontSize: 11, color: C.textSecond, textAlign: "right" }}>{c.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "linear-gradient(135deg, #7A5010, #D4A017)", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: "#fff" }}>Subir para Gold</div>
              <div style={{ fontFamily: F, fontSize: 12, color: "rgba(255,255,255,0.75)" }}>Faltam apenas 760 pts</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
          </div>
        </div>
        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
