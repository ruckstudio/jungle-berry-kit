"use client";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

function ProgressBar({ value, color = C.terra, bg = C.border, h = 6 }: { value: number; color?: string; bg?: string; h?: number }) {
  return (
    <div style={{ width: "100%", height: h, background: bg, borderRadius: 99, overflow: "hidden" }}>
      <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 99 }} />
    </div>
  );
}

const badges = [
  { label: "Primeiro pedido", emoji: "🛒", locked: false, pts: 50, date: "01 mai" },
  { label: "10 pedidos", emoji: "🏆", locked: false, pts: 50, date: "20 mai" },
  { label: "5 dias seguidos", emoji: "🔥", locked: true, pts: 100, progress: 40 },
  { label: "Provador", emoji: "🧪", locked: true, pts: 75, progress: 60 },
  { label: "Nível Gold", emoji: "⭐", locked: true, pts: 200, progress: 0 },
  { label: "50 pedidos", emoji: "💎", locked: true, pts: 200, progress: 20 },
];

export default function Screen23Conquistas() {
  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Conquistas</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>2 de 6 desbloqueadas</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 20px" }}>
        <div style={{ background: "linear-gradient(135deg, #2B0D16, #511927)", borderRadius: 16, padding: "14px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.65)", marginBottom: 4 }}>Progresso geral</div>
            <ProgressBar value={33} color={C.terra} bg="rgba(255,255,255,0.15)" h={6} />
            <div style={{ fontFamily: F, fontSize: 11, color: "rgba(244,230,198,0.55)", marginTop: 4 }}>2 de 6 conquistas</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: F, fontSize: 11, color: "rgba(244,230,198,0.65)", marginBottom: 2 }}>Pontos ganhos</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 18, color: "#F4E6C6" }}>+100 pts</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {badges.map((b, i) => (
            <div key={i} style={{ background: C.surface, borderRadius: 16, padding: "16px 12px 14px", border: `1px solid ${b.locked ? C.border : C.purpleLight}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: b.locked ? 0.65 : 1 }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: b.locked ? C.bg : C.purpleLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, border: b.locked ? `1.5px dashed ${C.border}` : "none", position: "relative" }}>
                {b.locked
                  ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="1.8" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
                  : b.emoji}
                {!b.locked && (
                  <div style={{ position: "absolute", top: -2, right: -2, width: 18, height: 18, borderRadius: "50%", background: C.floresta, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
                  </div>
                )}
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: C.textPrimary, lineHeight: 1.3, marginBottom: 2 }}>{b.label}</div>
                <div style={{ display: "inline-flex", background: b.locked ? C.bg : C.purpleLight, borderRadius: 99, padding: "2px 7px" }}>
                  <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: b.locked ? C.textMuted : C.acaiLight }}>+{b.pts} pts</span>
                </div>
              </div>
              {b.locked && (b.progress ?? 0) > 0 && (
                <div style={{ width: "100%" }}>
                  <ProgressBar value={b.progress ?? 0} color={C.acaiLight} bg={C.border} h={4} />
                  <div style={{ fontFamily: F, fontSize: 9, color: C.textMuted, marginTop: 3, textAlign: "center" }}>{b.progress}% concluído</div>
                </div>
              )}
              {!b.locked && b.date && <div style={{ fontFamily: F, fontSize: 10, color: C.floresta, fontWeight: 600 }}>{b.date}</div>}
            </div>
          ))}
        </div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
