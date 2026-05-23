"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const stores = [
  { name: "Jungle Berry Pinheiros", address: "Rua dos Pinheiros, 488", dist: "0,8 km", open: true, rating: 4.9, wait: "15 min", pinX: 110, pinY: 155 },
  { name: "Jungle Berry Jardins", address: "Rua Oscar Freire, 900", dist: "2,3 km", open: true, rating: 4.7, wait: "25 min", pinX: 245, pinY: 90 },
  { name: "Jungle Berry V. Madalena", address: "Rua Harmonia, 233", dist: "1,5 km", open: true, rating: 4.8, wait: "20 min", pinX: 320, pinY: 250 },
  { name: "Jungle Berry Moema", address: "Av. Ibirapuera, 3103", dist: "4,1 km", open: false, rating: 4.8, wait: null, pinX: 60, pinY: 300 },
];

const streets = [
  { x1: 0, y1: 120, x2: 390, y2: 120 }, { x1: 0, y1: 200, x2: 390, y2: 200 },
  { x1: 0, y1: 290, x2: 390, y2: 290 }, { x1: 80, y1: 0, x2: 80, y2: 380 },
  { x1: 180, y1: 0, x2: 180, y2: 380 }, { x1: 300, y1: 0, x2: 300, y2: 380 },
];
const blocks = [
  { x: 0, y: 0, w: 80, h: 120 }, { x: 80, y: 0, w: 100, h: 120 }, { x: 180, y: 0, w: 120, h: 120 }, { x: 300, y: 0, w: 90, h: 120 },
  { x: 0, y: 120, w: 80, h: 80 }, { x: 80, y: 120, w: 100, h: 80 }, { x: 180, y: 120, w: 120, h: 80 }, { x: 300, y: 120, w: 90, h: 80 },
  { x: 0, y: 200, w: 80, h: 90 }, { x: 80, y: 200, w: 100, h: 90 }, { x: 180, y: 200, w: 120, h: 90 }, { x: 300, y: 200, w: 90, h: 90 },
  { x: 0, y: 290, w: 80, h: 90 }, { x: 80, y: 290, w: 100, h: 90 }, { x: 180, y: 290, w: 120, h: 90 }, { x: 300, y: 290, w: 90, h: 90 },
];

function MapPlaceholder({ activePin, onPinTap }: { activePin: number; onPinTap: (i: number) => void }) {
  const height = 380;
  return (
    <div style={{ width: "100%", height, position: "relative", overflow: "hidden", backgroundColor: "#E8F0E4" }}>
      <svg width="390" height={height} style={{ position: "absolute", inset: 0 }}>
        {blocks.map((b, i) => (
          <rect key={i} x={b.x + 2} y={b.y + 2} width={b.w - 4} height={b.h - 4} rx="2" fill={i % 3 === 0 ? "#D8E8D0" : i % 3 === 1 ? "#E0ECD8" : "#D0E4CC"} />
        ))}
        {streets.map((s, i) => (
          <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#C8D8C0" strokeWidth={i < 3 ? 12 : 10} />
        ))}
        <text x="130" y="115" fill="#A0B898" fontSize="9" fontFamily="monospace">Av. Paulista</text>
        <text x="100" y="195" fill="#A0B898" fontSize="9" fontFamily="monospace">R. Augusta</text>
        {stores.map((s, i) => {
          const isActive = activePin === i;
          return (
            <g key={i} onClick={() => onPinTap(i)} style={{ cursor: "pointer" }}>
              <circle cx={s.pinX} cy={s.pinY} r={isActive ? 18 : 14} fill={isActive ? C.acaiLight : C.acaiMedium} opacity={0.2} />
              <circle cx={s.pinX} cy={s.pinY - 2} r={isActive ? 12 : 9} fill={isActive ? C.acaiLight : C.acaiMedium} />
              <circle cx={s.pinX} cy={s.pinY - 2} r={isActive ? 5 : 4} fill="#F4E6C6" />
              {!s.open && <circle cx={s.pinX} cy={s.pinY - 2} r={isActive ? 12 : 9} fill={C.textMuted} opacity={0.7} />}
            </g>
          );
        })}
        <circle cx="195" cy="230" r="12" fill={C.terra} opacity="0.2" />
        <circle cx="195" cy="230" r="7" fill={C.terra} />
        <circle cx="195" cy="230" r="3" fill="#fff" />
      </svg>
      <div style={{ position: "absolute", bottom: 8, right: 8, background: "rgba(255,255,255,0.8)", borderRadius: 4, padding: "2px 6px" }}>
        <span style={{ fontFamily: "monospace", fontSize: 9, color: "#888" }}>mapa · pins das unidades</span>
      </div>
    </div>
  );
}

export default function Screen32Mapa() {
  const [view, setView] = useState("mapa");
  const [activePin, setActivePin] = useState(0);

  const active = stores[activePin];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "8px 20px 12px", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ flex: 1, background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input placeholder="Buscar por cidade ou CEP" style={{ border: "none", outline: "none", flex: 1, fontFamily: F, fontSize: 14, color: C.textPrimary, background: "transparent" }} />
        </div>
        <div style={{ display: "flex", background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden" }}>
          {["mapa", "lista"].map(v => (
            <div key={v} onClick={() => setView(v)} style={{ padding: "10px 14px", background: view === v ? C.acaiMedium : "transparent", cursor: "pointer" }}>
              {v === "mapa"
                ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={view === v ? "#F4E6C6" : C.textSecond} strokeWidth="1.8" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={view === v ? "#F4E6C6" : C.textSecond} strokeWidth="1.8" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              }
            </div>
          ))}
        </div>
      </div>

      {view === "mapa" ? (
        <>
          <MapPlaceholder activePin={activePin} onPinTap={setActivePin} />

          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: C.surface, borderRadius: "24px 24px 0 0", padding: "16px 20px 36px", boxShadow: "0 -4px 24px rgba(0,0,0,0.12)" }}>
            <div style={{ width: 36, height: 4, borderRadius: 99, background: C.border, margin: "0 auto 16px" }} />

            <div style={{ display: "flex", gap: 5, justifyContent: "center", marginBottom: 16 }}>
              {stores.map((_, i) => (
                <div key={i} onClick={() => setActivePin(i)} style={{ width: activePin === i ? 20 : 6, height: 6, borderRadius: 99, background: activePin === i ? C.acaiLight : C.border, cursor: "pointer" }} />
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ flex: 1, marginRight: 12 }}>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: 18, color: C.textPrimary, marginBottom: 3 }}>{active.name}</div>
                <div style={{ fontFamily: F, fontSize: 13, color: C.textSecond, marginBottom: 6 }}>{active.address}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill={C.terra} stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
                    <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textPrimary }}>{active.rating}</span>
                  </div>
                  <span style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>{active.dist}</span>
                  {active.open && <span style={{ fontFamily: F, fontSize: 12, color: C.floresta, fontWeight: 600 }}>~{active.wait}</span>}
                </div>
              </div>
              <div style={{ background: active.open ? C.greenLight : "#FFF0EE", borderRadius: 99, padding: "4px 10px", flexShrink: 0 }}>
                <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: active.open ? C.floresta : C.terra }}>{active.open ? "Aberta" : "Fechada"}</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1, background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="1.8" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textSecond }}>Ver no mapa</span>
              </div>
              {active.open && (
                <div style={{ flex: 1, background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 12, padding: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer", boxShadow: "0 4px 14px rgba(207,96,58,0.3)" }}>
                  <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#F4E6C6" }}>Pedir aqui</span>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div style={{ position: "absolute", top: 130, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
          {stores.map((s, i) => (
            <div key={i} style={{ background: C.surface, borderRadius: 16, padding: "16px", border: `1px solid ${C.border}`, opacity: s.open ? 1 : 0.7 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary, marginBottom: 2 }}>{s.name}</div>
                  <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>{s.address}</div>
                </div>
                <div style={{ background: s.open ? C.greenLight : "#FFF0EE", borderRadius: 99, padding: "3px 8px", flexShrink: 0, marginLeft: 8 }}>
                  <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: s.open ? C.floresta : C.terra }}>{s.open ? "Aberta" : "Fechada"}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill={C.terra} stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
                    <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textPrimary }}>{s.rating}</span>
                  </div>
                  <span style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>{s.dist}</span>
                  {s.open && <span style={{ fontFamily: F, fontSize: 12, color: C.floresta, fontWeight: 600 }}>~{s.wait}</span>}
                </div>
                {s.open && (
                  <div style={{ background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 10, padding: "7px 14px", cursor: "pointer", boxShadow: "0 3px 10px rgba(207,96,58,0.3)" }}>
                    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#F4E6C6" }}>Pedir aqui</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
