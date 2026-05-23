"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

function StepHeader({ title, step }: { title: string; step: number }) {
  return (
    <div style={{ padding: "10px 20px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface, flexShrink: 0 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
        </div>
        <span style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary, flex: 1 }}>{title}</span>
        <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textMuted }}>{step}/7</span>
      </div>
      <div style={{ display: "flex", gap: 3 }}>
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 99, background: i < step ? C.acaiLight : C.border }} />
        ))}
      </div>
    </div>
  );
}

export default function Screen08Modo() {
  const [mode, setMode] = useState<string | null>(null);

  const modes = [
    {
      id: "retirada", label: "Retirada", sub: "Retire na loja no horário escolhido",
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
    },
    {
      id: "delivery", label: "Delivery", sub: "Receba em casa ou no trabalho",
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>,
    },
  ];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, display: "flex", flexDirection: "column" }}>
      <StatusBar />
      <StepHeader title="Novo pedido" step={1} />

      <div style={{ flex: 1, padding: "8px 20px 32px", display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 24, color: C.textPrimary, marginBottom: 6 }}>Como quer receber?</div>
        <div style={{ fontFamily: F, fontSize: 14, color: C.textSecond, marginBottom: 32 }}>Escolha a modalidade do seu pedido</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
          {modes.map(m => {
            const sel = mode === m.id;
            return (
              <div key={m.id} onClick={() => setMode(m.id)} style={{ background: C.surface, borderRadius: 20, padding: "28px 24px", border: `2px solid ${sel ? C.acaiLight : C.border}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 20, transition: "all 0.2s", boxShadow: sel ? `0 0 0 4px ${C.purpleLight}` : "none" }}>
                <div style={{ width: 72, height: 72, borderRadius: 18, background: sel ? C.purpleLight : C.bg, display: "flex", alignItems: "center", justifyContent: "center", color: sel ? C.acaiLight : C.textMuted, flexShrink: 0 }}>
                  {m.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: C.textPrimary, marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontFamily: F, fontSize: 14, color: C.textSecond }}>{m.sub}</div>
                </div>
                <div style={{ width: 24, height: 24, borderRadius: "50%", border: `2px solid ${sel ? C.acaiLight : C.border}`, background: sel ? C.acaiLight : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {sel && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="3" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
          {["Retirada: pronto em 15–20 min", "Delivery: 30–45 min"].map((t, i) => (
            <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 99, padding: "6px 12px", display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: i === 0 ? C.floresta : C.terra }} />
              <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: C.textSecond }}>{t}</span>
            </div>
          ))}
        </div>

        <div onClick={() => {}} style={{ background: mode ? "linear-gradient(145deg, #D97050, #CF603A)" : C.border, borderRadius: 14, padding: 16, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: mode ? "0 6px 20px rgba(207,96,58,0.35)" : "none", cursor: mode ? "pointer" : "not-allowed" }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: mode ? "#F4E6C6" : C.textMuted }}>Continuar</span>
        </div>
      </div>
    </div>
  );
}
