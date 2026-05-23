"use client";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { TabBar } from "@/components/ui/ScreenPrimitives";

function ProgressBar({ value, color = C.terra, bg = C.border, h = 6 }: { value: number; color?: string; bg?: string; h?: number }) {
  return (
    <div style={{ width: "100%", height: h, background: bg, borderRadius: 99, overflow: "hidden" }}>
      <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 99 }} />
    </div>
  );
}

const recentConquistas = [
  { label: "Primeiro pedido", done: true },
  { label: "10 pedidos", done: true },
  { label: "5 dias seguidos", done: false, progress: 40 },
];

const tiers = [
  { name: "Bronze", mult: "1×", color: "#CD7F32", done: true, current: false },
  { name: "Silver", mult: "1.2×", color: "#9B9EA8", done: true, current: true },
  { name: "Gold", mult: "1.5×", color: "#D4A017", done: false, current: false },
  { name: "Platinum", mult: "2×", color: "#6B8EBC", done: false, current: false },
];

export default function Screen20Dashboard() {
  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <div style={{ position: "absolute", top: 42, bottom: 83, left: 0, right: 0, overflowY: "auto" }}>

        <div style={{ padding: "12px 20px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 24, color: C.textPrimary }}>Meu Clube</div>
            <div style={{ fontFamily: F, fontSize: 13, color: C.textSecond, marginTop: 1 }}>Temporada 2025</div>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: C.surface, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
          </div>
        </div>

        {/* Tier card */}
        <div style={{ padding: "0 20px 16px" }}>
          <div style={{ background: "linear-gradient(135deg, #2B0D16 0%, #511927 60%, #912942 100%)", borderRadius: 20, padding: "22px 20px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
            <div style={{ position: "absolute", bottom: -40, right: 20, width: 90, height: 90, borderRadius: "50%", background: "rgba(207,96,58,0.12)" }} />

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #B0B3BEdd, #9B9EA8)", border: "2px solid rgba(155,158,168,0.5)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 3px 12px rgba(155,158,168,0.5)" }}>
                  <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: "#fff" }}>S</span>
                </div>
                <div>
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: "#F4E6C6" }}>Silver</div>
                  <div style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: "rgba(244,230,198,0.65)", letterSpacing: 0.5 }}>1.2× pontos em todo pedido</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: F, fontSize: 11, color: "rgba(244,230,198,0.6)", marginBottom: 2 }}>Cashback</div>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: 18, color: C.terra }}>R$ 4,50</div>
              </div>
            </div>

            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 8 }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 34, color: "#F4E6C6" }}>1.240</span>
                <span style={{ fontFamily: F, fontSize: 15, color: "rgba(244,230,198,0.65)" }}>pts</span>
              </div>
              <ProgressBar value={62} color={C.terra} bg="rgba(255,255,255,0.15)" h={7} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
                <span style={{ fontFamily: F, fontSize: 10, color: "rgba(244,230,198,0.55)" }}>Silver</span>
                <span style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: "rgba(244,230,198,0.8)" }}>760 pts para Gold</span>
              </div>
            </div>
          </div>
        </div>

        {/* Shortcuts */}
        <div style={{ padding: "0 20px 16px", display: "flex", gap: 10 }}>
          {[
            { label: "Ver extrato", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="9" y1="7" x2="15" y2="7" /><line x1="9" y1="11" x2="15" y2="11" /><line x1="9" y1="15" x2="13" y2="15" /></svg> },
            { label: "Resgatar", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12" /><rect x="2" y="7" width="20" height="5" /><line x1="12" y1="22" x2="12" y2="7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" /></svg> },
            { label: "Conquistas", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></svg> },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, background: C.surface, borderRadius: 14, padding: "12px 10px", border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
              <div style={{ color: C.acaiLight }}>{s.icon}</div>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: C.textPrimary }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Conquistas recentes */}
        <div style={{ padding: "0 20px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary }}>Conquistas recentes</span>
            <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.acaiLight }}>Ver todas</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="2.2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {recentConquistas.map((c, i) => (
              <div key={i} style={{ background: C.surface, borderRadius: 14, padding: "12px 14px", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12, opacity: c.done ? 1 : 0.85 }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: c.done ? C.purpleLight : C.bg, border: c.done ? "none" : `1.5px dashed ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {c.done
                    ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="2.2" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="1.8" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: F, fontWeight: 600, fontSize: 14, color: C.textPrimary, marginBottom: 4 }}>{c.label}</div>
                  {c.done && <div style={{ fontFamily: F, fontSize: 11, color: C.floresta, fontWeight: 600 }}>Concluído ✓</div>}
                  {!c.done && c.progress && (
                    <div>
                      <ProgressBar value={c.progress} color={C.acaiLight} bg={C.border} h={4} />
                      <div style={{ fontFamily: F, fontSize: 10, color: C.textMuted, marginTop: 3 }}>Em progresso</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tiers */}
        <div style={{ padding: "0 20px 20px" }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary, marginBottom: 12 }}>Níveis do programa</div>
          <div style={{ display: "flex", gap: 8 }}>
            {tiers.map((t, i) => (
              <div key={i} style={{ flex: 1, borderRadius: 12, padding: "10px 6px", background: t.current ? "linear-gradient(145deg, #511927, #912942)" : t.done ? C.purpleLight : C.surface, border: `1.5px solid ${t.current ? C.acaiLight : t.done ? C.purpleLight : C.border}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, ${t.color}dd, ${t.color})`, border: `1.5px solid ${t.color}55` }} />
                <div style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: t.current ? "#F4E6C6" : t.done ? C.acaiMedium : C.textMuted }}>{t.name}</div>
                <div style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: t.current ? "rgba(244,230,198,0.7)" : t.done ? C.acaiLight : C.textMuted }}>{t.mult}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 16 }} />
      </div>
      <TabBar activeTab="loyalty" />
    </div>
  );
}
