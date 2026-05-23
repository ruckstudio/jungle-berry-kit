"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const orders = [
  { id: "#4892", store: "Pinheiros", date: "22 mai", items: "Tigela Premium + Smoothie", mode: "Retirada", value: "R$ 46,80", status: "concluídos", pts: 17 },
  { id: "#4751", store: "Jardins", date: "15 mai", items: "Tigela Tradicional", mode: "Delivery", value: "R$ 29,80", status: "concluídos", pts: 8 },
  { id: "#4613", store: "Pinheiros", date: "08 mai", items: "Tigela XL + Granola extra", mode: "Retirada", value: "R$ 47,90", status: "concluídos", pts: 14 },
  { id: "#4502", store: "V. Madalena", date: "01 mai", items: "Smoothie Açaí × 2", mode: "Delivery", value: "R$ 37,80", status: "cancelados", pts: 0 },
];

export default function Screen28MeusPedidos() {
  const [filter, setFilter] = useState("concluídos");
  const [reordering, setReordering] = useState<number | null>(null);

  const filtered = orders.filter(o => o.status === filter);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Meus pedidos</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>8 pedidos realizados</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 20px 14px", display: "flex", gap: 8 }}>
        {["em andamento", "concluídos", "cancelados"].map(f => (
          <div key={f} onClick={() => setFilter(f)} style={{ borderRadius: 99, padding: "7px 14px", background: filter === f ? C.acaiMedium : C.surface, border: `1.5px solid ${filter === f ? C.acaiMedium : C.border}`, cursor: "pointer", flexShrink: 0 }}>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: filter === f ? "#F4E6C6" : C.textSecond, textTransform: "capitalize" }}>{f}</span>
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", top: 200, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "0 20px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
        {filter === "em andamento" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 200, gap: 10 }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>
            <span style={{ fontFamily: F, fontSize: 14, color: C.textMuted }}>Nenhum pedido em andamento</span>
          </div>
        )}
        {filtered.map((o, i) => (
          <div key={i} style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden" }}>
            <div style={{ padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 14, color: C.textPrimary }}>{o.id}</span>
                  <div style={{ background: o.status === "cancelados" ? "#FFF0EE" : C.greenLight, borderRadius: 99, padding: "2px 8px" }}>
                    <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: o.status === "cancelados" ? C.terra : C.floresta, textTransform: "capitalize" }}>{o.status}</span>
                  </div>
                </div>
                <span style={{ fontFamily: F, fontSize: 12, color: C.textMuted }}>{o.date}</span>
              </div>
              <div style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textPrimary, marginBottom: 2 }}>Jungle Berry {o.store}</div>
              <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginBottom: 6 }}>{o.items} · {o.mode}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: C.textPrimary }}>{o.value}</span>
                {o.pts > 0 && (
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.floresta} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                    <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: C.floresta }}>+{o.pts} pts</span>
                  </div>
                )}
              </div>
            </div>

            {o.status === "concluídos" && (
              <div style={{ borderTop: `1px solid ${C.border}`, display: "flex" }}>
                <div style={{ flex: 1, padding: "10px", display: "flex", alignItems: "center", justifyContent: "center", borderRight: `1px solid ${C.border}`, cursor: "pointer" }}>
                  <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textSecond }}>Ver detalhes</span>
                </div>
                <div
                  onClick={() => { setReordering(i); setTimeout(() => setReordering(null), 1800); }}
                  style={{ flex: 1, padding: "10px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: reordering === i ? C.greenLight : "transparent" }}
                >
                  <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: reordering === i ? C.floresta : C.acaiLight }}>
                    {reordering === i ? "Adicionado! ✓" : "Pedir de novo"}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
