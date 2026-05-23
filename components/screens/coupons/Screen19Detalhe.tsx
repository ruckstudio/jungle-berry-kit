"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

export default function Screen19Detalhe() {
  const [grabbed, setGrabbed] = useState(false);

  const rules = [
    { label: "Tipo de desconto", value: "Valor fixo (FIXED)" },
    { label: "Desconto", value: "R$ 5,00" },
    { label: "Pedido mínimo", value: "R$ 20,00" },
    { label: "Válido até", value: "28/05/2025 · 23:59" },
    { label: "Lojas aceitas", value: "Todas as unidades" },
    { label: "Canal", value: "Online (app)" },
    { label: "Uso por conta", value: "1 utilização" },
    { label: "Exclusivo clube", value: "Não — disponível a todos" },
  ];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
        </div>
        <span style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Detalhe do cupom</span>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 90, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 20px" }}>
        <div style={{ background: C.surface, borderRadius: 20, overflow: "hidden", marginBottom: 16, border: `1px solid ${C.border}` }}>
          <div style={{ background: `linear-gradient(135deg, ${C.acaiMedium}, ${C.acaiLight})`, padding: "24px 24px 32px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -20, top: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
            <div style={{ position: "absolute", left: -10, bottom: -30, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: "rgba(244,230,198,0.7)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>Código do cupom</div>
              <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 30, color: "#F4E6C6", letterSpacing: 3 }}>BEMVINDO5</div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: "#F4E6C6", marginTop: 4 }}>R$ 5,00 off</div>
            </div>
          </div>

          <div style={{ position: "relative", height: 0, overflow: "visible" }}>
            <div style={{ position: "absolute", left: -1, top: -12, width: 24, height: 24, borderRadius: "50%", background: C.bg, border: `1px solid ${C.border}` }} />
            <div style={{ position: "absolute", right: -1, top: -12, width: 24, height: 24, borderRadius: "50%", background: C.bg, border: `1px solid ${C.border}` }} />
            <div style={{ position: "absolute", left: 20, right: 20, top: -1, borderTop: `2px dashed ${C.border}` }} />
          </div>

          <div style={{ padding: "20px 20px 16px" }}>
            {rules.map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", paddingBottom: 10, marginBottom: i < rules.length - 1 ? 10 : 0, borderBottom: i < rules.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <span style={{ fontFamily: F, fontSize: 12, color: C.textSecond, fontWeight: 500 }}>{r.label}</span>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textPrimary, textAlign: "right", maxWidth: 180 }}>{r.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: C.purpleLight, borderRadius: 14, padding: "12px 14px", display: "flex", gap: 10, marginBottom: 16, border: `1px solid rgba(145,41,66,0.12)` }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="1.8" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 1 }}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
          <span style={{ fontFamily: F, fontSize: 12, color: C.acaiMedium, lineHeight: 1.5 }}>
            Este cupom é aplicado automaticamente no carrinho. Válido apenas para pedidos feitos pelo app.
          </span>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: C.surface, borderTop: `1px solid ${C.border}`, padding: "12px 20px 30px" }}>
        <div onClick={() => setGrabbed(g => !g)} style={{ background: grabbed ? "linear-gradient(145deg, #69703D, #4A5020)" : "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: grabbed ? "0 8px 24px rgba(105,112,61,0.35)" : "0 8px 24px rgba(207,96,58,0.35)", cursor: "pointer" }}>
          {grabbed && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>}
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: "#F4E6C6" }}>
            {grabbed ? "Cupom ativo na sua carteira!" : "Pegar cupom"}
          </span>
        </div>
      </div>
    </div>
  );
}
