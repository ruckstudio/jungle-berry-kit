"use client";
import { useState, useEffect } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

export default function Screen16Acompanhamento() {
  const [pulse, setPulse] = useState(true);
  useEffect(() => { const t = setInterval(() => setPulse(p => !p), 900); return () => clearInterval(t); }, []);

  const steps = [
    { label: "Recebido", done: true, active: false },
    { label: "Em preparo", done: false, active: true },
    { label: "Pronto", done: false, active: false },
    { label: "Retirado", done: false, active: false },
  ];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <div style={{ padding: "10px 20px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
          </div>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary, flex: 1 }}>Pedido #4892</span>
          <div style={{ background: C.greenLight, borderRadius: 99, padding: "4px 10px", display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.floresta, opacity: pulse ? 1 : 0.3, transition: "opacity 0.4s" }} />
            <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: C.floresta }}>Ao vivo</span>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "12px 20px 24px" }}>
        <div style={{ background: C.surface, borderRadius: 20, padding: "20px", border: `1px solid ${C.border}`, marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20, position: "relative" }}>
            <div style={{ position: "absolute", top: 20, left: "12.5%", right: "12.5%", height: 3, background: C.border, zIndex: 0 }}>
              <div style={{ width: "38%", height: "100%", background: C.floresta, borderRadius: 99 }} />
            </div>
            {steps.map((s, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, flex: 1, zIndex: 1 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: s.done ? C.floresta : s.active ? C.acaiLight : C.bg, border: `3px solid ${s.done ? C.floresta : s.active ? C.acaiLight : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: s.active ? `0 0 0 ${pulse ? 6 : 3}px rgba(145,41,66,0.18)` : "none" }}>
                  {s.done ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="3" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg> : <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.active ? "#F4E6C6" : C.border }} />}
                </div>
                <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: s.done ? C.floresta : s.active ? C.acaiLight : C.textMuted, textAlign: "center", lineHeight: 1.2 }}>{s.label}</span>
              </div>
            ))}
          </div>
          <div style={{ background: C.bg, borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="2" strokeLinecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
            <div>
              <div style={{ fontFamily: F, fontWeight: 700, fontSize: 13, color: C.textPrimary }}>Em preparo na cozinha</div>
              <div style={{ fontFamily: F, fontSize: 11, color: C.textSecond }}>Jungle Berry Pinheiros · Retirada</div>
            </div>
          </div>
        </div>

        <div style={{ background: `linear-gradient(135deg, ${C.acaiMedium}, ${C.acaiLight})`, borderRadius: 16, padding: "16px", marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.7)", marginBottom: 2 }}>Previsão de preparo</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: "#F4E6C6" }}>~12 minutos</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.7)", marginBottom: 2 }}>Pronto às</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: "#F4E6C6" }}>09:53</div>
          </div>
        </div>

        <div style={{ background: C.surface, borderRadius: 16, padding: "16px", border: `1px solid ${C.border}`, marginBottom: 14 }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: C.textPrimary, marginBottom: 10 }}>Itens do pedido</div>
          {[{ n: "1x Tigela Premium", s: "Banana · Granola · Leite condensado" }, { n: "1x Smoothie Açaí", s: "Sem toppings" }].map((it, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: i < 1 ? 10 : 0 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.terra, marginTop: 5, flexShrink: 0 }} />
              <div><div style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textPrimary }}>{it.n}</div><div style={{ fontFamily: F, fontSize: 11, color: C.textSecond }}>{it.s}</div></div>
            </div>
          ))}
        </div>

        <div style={{ background: C.surface, borderRadius: 16, padding: "14px 16px", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: C.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="1.8" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F, fontWeight: 600, fontSize: 14, color: C.textPrimary }}>Fale conosco</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>Problema com o pedido?</div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
        </div>
      </div>
    </div>
  );
}
