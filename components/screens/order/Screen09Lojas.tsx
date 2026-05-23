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

export default function Screen09Lojas() {
  const [view, setView] = useState("list");
  const [filter, setFilter] = useState("todas");

  const stores = [
    { name: "Jungle Berry Pinheiros", address: "Rua dos Pinheiros, 488", dist: "0,8 km", hours: "Fecha às 22h", open: true, rating: 4.9, wait: "15 min" },
    { name: "Jungle Berry Vila Madalena", address: "Rua Harmonia, 233", dist: "1,5 km", hours: "Fecha às 23h", open: true, rating: 4.8, wait: "20 min" },
    { name: "Jungle Berry Jardins", address: "Rua Oscar Freire, 900", dist: "2,3 km", hours: "Fecha às 21h", open: true, rating: 4.7, wait: "25 min" },
    { name: "Jungle Berry Moema", address: "Av. Ibirapuera, 3103", dist: "4,1 km", hours: "Abre às 10h", open: false, rating: 4.8, wait: null },
  ];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <StepHeader title="Escolha a loja" step={2} />

      <div style={{ padding: "0 20px 12px", display: "flex", gap: 10 }}>
        <div style={{ flex: 1, background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "11px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input placeholder="Buscar por CEP ou cidade" style={{ border: "none", outline: "none", flex: 1, fontFamily: F, fontSize: 14, color: C.textPrimary, background: "transparent" }} />
        </div>
        <div onClick={() => setView(v => v === "list" ? "map" : "list")} style={{ width: 44, height: 44, borderRadius: 12, background: view === "map" ? C.acaiMedium : C.surface, border: `1.5px solid ${view === "map" ? C.acaiMedium : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: view === "map" ? "#F4E6C6" : C.textSecond }}>
          {view === "list"
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, padding: "0 20px 14px", overflowX: "auto", scrollbarWidth: "none" }}>
        {["todas", "abertas", "próximas"].map(f => (
          <div key={f} onClick={() => setFilter(f)} style={{ borderRadius: 99, padding: "7px 16px", border: `1.5px solid ${filter === f ? C.acaiLight : C.border}`, background: filter === f ? C.purpleLight : C.surface, cursor: "pointer", flexShrink: 0 }}>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: filter === f ? C.acaiLight : C.textSecond, textTransform: "capitalize" }}>{f}</span>
          </div>
        ))}
      </div>

      {view === "map" && (
        <div style={{ margin: "0 20px", height: 200, borderRadius: 16, overflow: "hidden", marginBottom: 16, position: "relative" }}>
          <div style={{ width: "100%", height: "100%", background: "repeating-linear-gradient(-45deg, #E8EDD4 0px, #E8EDD4 10px, #D8E4C0 10px, #D8E4C0 20px)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 4 }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={C.floresta} strokeWidth="1.6" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
            <span style={{ fontFamily: "monospace", fontSize: 10, color: C.floresta }}>mapa · pins das lojas</span>
          </div>
        </div>
      )}

      <div style={{ position: "absolute", top: view === "map" ? 340 : 240, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "0 20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        {stores.map((s, i) => (
          <div key={i} style={{ background: C.surface, borderRadius: 16, padding: "16px", border: `1px solid ${C.border}`, opacity: s.open ? 1 : 0.6 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ flex: 1, marginRight: 10 }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary, marginBottom: 2 }}>{s.name}</div>
                <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>{s.address}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
                <div style={{ background: s.open ? C.greenLight : "#FFF0EE", borderRadius: 99, padding: "3px 8px" }}>
                  <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: s.open ? C.floresta : C.terra }}>{s.open ? "Aberta" : "Fechada"}</span>
                </div>
                <span style={{ fontFamily: F, fontSize: 11, color: C.textMuted }}>{s.dist}</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill={C.terra} stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" /></svg>
                  <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textPrimary }}>{s.rating}</span>
                </div>
                {s.open && <span style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>~{s.wait}</span>}
                {!s.open && <span style={{ fontFamily: F, fontSize: 12, color: C.textMuted }}>{s.hours}</span>}
              </div>
              {s.open && (
                <div style={{ background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 10, padding: "8px 16px", cursor: "pointer", boxShadow: "0 3px 10px rgba(207,96,58,0.3)" }}>
                  <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#F4E6C6" }}>Pedir aqui</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
