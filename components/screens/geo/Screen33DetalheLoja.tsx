"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const hours = [
  { day: "Segunda", open: "10:00", close: "22:00", today: false },
  { day: "Terça", open: "10:00", close: "22:00", today: false },
  { day: "Quarta", open: "10:00", close: "22:00", today: true },
  { day: "Quinta", open: "10:00", close: "22:00", today: false },
  { day: "Sexta", open: "10:00", close: "23:00", today: false },
  { day: "Sábado", open: "09:00", close: "23:00", today: false },
  { day: "Domingo", open: "09:00", close: "21:00", today: false },
];

const chips = [
  { label: "Delivery · até 5 km", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#69703D" strokeWidth="2" strokeLinecap="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> },
  { label: "Retirada disponível", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#69703D" strokeWidth="2" strokeLinecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg> },
  { label: "Paga na entrega", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#69703D" strokeWidth="2" strokeLinecap="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> },
];

export default function Screen33DetalheLoja() {
  const [orderStarted, setOrderStarted] = useState(false);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ position: "absolute", top: 42, bottom: 86, left: 0, right: 0, overflowY: "auto" }}>

        <div style={{ position: "relative" }}>
          <div style={{ width: "100%", height: 200, background: "repeating-linear-gradient(-45deg, #E8EDD4 0px, #E8EDD4 12px, #D8E4C0 12px, #D8E4C0 24px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={C.floresta} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            <span style={{ fontFamily: "monospace", fontSize: 10, color: C.floresta, opacity: 0.7 }}>foto da loja</span>
          </div>
          <div style={{ position: "absolute", top: 12, left: 16, width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </div>
          <div style={{ position: "absolute", top: 12, right: 16, width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="1.8" strokeLinecap="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          </div>
          <div style={{ position: "absolute", bottom: 12, right: 12, background: C.floresta, borderRadius: 99, padding: "5px 12px", display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#A8F0B8" }} />
            <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "#fff" }}>Aberta agora · fecha às 22h</span>
          </div>
        </div>

        <div style={{ padding: "16px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.textPrimary, marginBottom: 4 }}>Jungle Berry Pinheiros</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill={C.terra} stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: C.textPrimary }}>4.9</span>
            </div>
            <span style={{ fontFamily: F, fontSize: 13, color: C.textSecond }}>(247 avaliações)</span>
            <span style={{ fontFamily: F, fontSize: 13, color: C.textSecond }}>· 0,8 km</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.acaiLight }}>Rua dos Pinheiros, 488 · Pinheiros · SP</span>
          </div>
        </div>

        <div style={{ padding: "14px 20px", background: C.surface, borderBottom: `1px solid ${C.border}`, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {chips.map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, background: C.greenLight, borderRadius: 99, padding: "6px 12px" }}>
              {c.icon}
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.floresta }}>{c.label}</span>
            </div>
          ))}
        </div>

        <div style={{ padding: "14px 20px", background: C.surface, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: C.textPrimary }}>Raio de entrega</span>
          <span style={{ fontFamily: F, fontSize: 14, fontWeight: 800, color: C.acaiMedium }}>5,0 km</span>
        </div>

        <div style={{ padding: "16px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary, marginBottom: 12 }}>Horários de funcionamento</div>
          {hours.map((h, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: i < hours.length - 1 ? 8 : 0, marginBottom: i < hours.length - 1 ? 8 : 0, borderBottom: i < hours.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: h.today ? 700 : 500, color: h.today ? C.textPrimary : C.textSecond, minWidth: 70 }}>{h.day}</span>
                {h.today && <div style={{ background: C.purpleLight, borderRadius: 99, padding: "1px 6px" }}><span style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: C.acaiLight }}>Hoje</span></div>}
              </div>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: h.today ? 700 : 400, color: h.today ? C.textPrimary : C.textSecond }}>{h.open} – {h.close}</span>
            </div>
          ))}
        </div>

        <div style={{ height: 20 }} />
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: C.surface, borderTop: `1px solid ${C.border}`, padding: "12px 20px 28px" }}>
        <div
          onClick={() => setOrderStarted(o => !o)}
          style={{ background: orderStarted ? "linear-gradient(145deg, #69703D, #4A5020)" : "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: orderStarted ? "0 8px 24px rgba(105,112,61,0.35)" : "0 8px 24px rgba(207,96,58,0.35)", cursor: "pointer" }}
        >
          {orderStarted && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>}
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: "#F4E6C6" }}>{orderStarted ? "Pedido iniciado!" : "Iniciar pedido aqui"}</span>
        </div>
      </div>
    </div>
  );
}
