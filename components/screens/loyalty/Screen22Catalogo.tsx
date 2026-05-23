"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const prizes = [
  { name: "Açaí Grátis 300ml", pts: 300, emoji: "🍇", canRedeem: true },
  { name: "Topping Extra", pts: 150, emoji: "🍓", canRedeem: true },
  { name: "Desconto 15%", pts: 200, emoji: "💸", canRedeem: true },
  { name: "Frete Grátis", pts: 100, emoji: "🚚", canRedeem: true },
  { name: "Tigela XL Grátis", pts: 500, emoji: "🏆", canRedeem: false },
  { name: "Cashback R$ 10,00", pts: 800, emoji: "💰", canRedeem: false },
];

export default function Screen22Catalogo() {
  const [confirmed, setConfirmed] = useState<number | null>(null);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Resgatar prêmios</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>1.240 pts disponíveis</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "0 20px 20px" }}>
        <div style={{ background: C.purpleLight, borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, marginBottom: 16, border: `1px solid rgba(145,41,66,0.12)` }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
          <span style={{ fontFamily: F, fontSize: 12, color: C.acaiMedium }}>O resgate gera um cupom válido por 30 dias na sua carteira.</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {prizes.map((p, i) => (
            <div key={i} style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden", opacity: p.canRedeem ? 1 : 0.6 }}>
              <div style={{ background: p.canRedeem ? C.purpleLight : C.bg, height: 80, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>
                {p.emoji}
              </div>
              <div style={{ padding: "10px 12px 12px" }}>
                <div style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: C.textPrimary, marginBottom: 6, lineHeight: 1.3 }}>{p.name}</div>
                <div style={{ background: p.canRedeem ? C.purpleLight : C.bg, borderRadius: 99, padding: "3px 8px", display: "inline-block", marginBottom: 8 }}>
                  <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: p.canRedeem ? C.acaiLight : C.textMuted }}>{p.pts} pts</span>
                </div>
                <div
                  onClick={() => p.canRedeem && setConfirmed(confirmed === i ? null : i)}
                  style={{ background: confirmed === i ? C.floresta : p.canRedeem ? "linear-gradient(145deg, #D97050, #CF603A)" : C.bg, borderRadius: 10, padding: "8px", display: "flex", alignItems: "center", justifyContent: "center", cursor: p.canRedeem ? "pointer" : "not-allowed", border: p.canRedeem ? "none" : `1px solid ${C.border}` }}
                >
                  <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: p.canRedeem ? "#F4E6C6" : C.textMuted }}>
                    {confirmed === i ? "Resgatado! ✓" : p.canRedeem ? "Resgatar" : "Pts insuf."}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
