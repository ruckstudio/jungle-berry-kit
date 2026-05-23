"use client";
import { useState, useEffect } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

export default function Screen15Confirmacao() {
  const [ptsDone, setPtsDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setPtsDone(true), 800); return () => clearTimeout(t); }, []);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 20px 32px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(145deg, #69703D, #4A5020)", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 16, marginBottom: 16, boxShadow: "0 12px 36px rgba(105,112,61,0.45)" }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
        </div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 24, color: C.textPrimary, textAlign: "center", marginBottom: 4 }}>Pedido confirmado!</div>
        <div style={{ fontFamily: F, fontSize: 14, color: C.textSecond, textAlign: "center", marginBottom: 6 }}>Número do pedido</div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 28, color: C.acaiMedium, marginBottom: 20 }}>#4892</div>

        <div style={{ background: ptsDone ? C.greenLight : C.bg, border: `1.5px solid ${ptsDone ? C.floresta : C.border}`, borderRadius: 14, padding: "12px 20px", display: "flex", alignItems: "center", gap: 10, marginBottom: 24, transition: "all 0.5s", width: "100%" }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: ptsDone ? C.floresta : C.border, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.5s" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 18, color: ptsDone ? C.floresta : C.textMuted, transition: "color 0.5s" }}>+17 pontos {ptsDone ? "creditados!" : "..."}</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>Novo saldo: 1.257 pts · Silver</div>
          </div>
        </div>

        <div style={{ width: "100%", background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, padding: "16px", marginBottom: 16 }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: C.textPrimary, marginBottom: 12 }}>Resumo do pedido</div>
          {[["Loja", "Jungle Berry Pinheiros"], ["Modo", "Retirada na loja"], ["Itens", "Tigela Premium + Smoothie"], ["Pagamento", "PIX"], ["Total pago", "R$ 46,80"]].map(([k, v], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: i < 4 ? 8 : 0 }}>
              <span style={{ fontFamily: F, fontSize: 13, color: C.textSecond }}>{k}</span>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textPrimary }}>{v}</span>
            </div>
          ))}
        </div>

        <div style={{ width: "100%", background: `linear-gradient(135deg, ${C.acaiMedium}, ${C.acaiLight})`, borderRadius: 16, padding: "16px", marginBottom: 24, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 13, background: "rgba(244,230,198,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 18, color: "#F4E6C6" }}>Pronto em ~20 min</div>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.75)" }}>Acompanhe o preparo em tempo real</div>
          </div>
        </div>

        <div style={{ width: "100%", background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(207,96,58,0.35)", cursor: "pointer" }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: "#F4E6C6" }}>Acompanhar pedido →</span>
        </div>
      </div>
    </div>
  );
}
