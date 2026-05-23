"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const groups = [
  {
    name: "Frutas", rule: "Escolha até 3", max: 3,
    items: [
      { label: "Banana", price: null },
      { label: "Morango", price: "+R$ 3,00" },
      { label: "Manga", price: "+R$ 3,00" },
      { label: "Uva", price: "+R$ 2,00" },
      { label: "Kiwi", price: "+R$ 3,00" },
    ],
  },
  {
    name: "Complementos", rule: "Escolha até 2", max: 2,
    items: [
      { label: "Granola", price: null },
      { label: "Leite condensado", price: "+R$ 2,00" },
      { label: "Mel", price: "+R$ 2,00" },
      { label: "Paçoca", price: "+R$ 2,00" },
    ],
  },
];

export default function Screen12Detalhe() {
  const [selections, setSelections] = useState<Record<string, boolean>>({ Banana: true, Granola: true, "Leite condensado": true });
  const [qty, setQty] = useState(1);

  const toggle = (groupName: string, label: string, max: number) => {
    const groupItems = groups.find(g => g.name === groupName)!.items.map(i => i.label);
    const currentCount = groupItems.filter(l => selections[l]).length;
    setSelections(prev => {
      if (prev[label]) return { ...prev, [label]: false };
      if (currentCount >= max) return prev;
      return { ...prev, [label]: true };
    });
  };

  const extras = Object.entries(selections).filter(([, v]) => v).map(([k]) => {
    for (const g of groups) { const it = g.items.find(i => i.label === k); if (it?.price) return parseFloat(it.price.replace("+R$ ", "").replace(",", ".")); }
    return 0;
  }).reduce((a, b) => a + b, 0);

  const total = ((32.90 + extras) * qty).toFixed(2).replace(".", ",");

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.surface, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ width: "100%", height: 220, background: "repeating-linear-gradient(-45deg, #F4E6C6 0px, #F4E6C6 10px, #EDD8B4 10px, #EDD8B4 20px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: "monospace", fontSize: 10, color: C.textMuted }}>açaí bowl · foto do produto</span>
      </div>

      <div style={{ position: "absolute", top: 262, bottom: 86, left: 0, right: 0, overflowY: "auto" }}>
        <div style={{ padding: "10px 20px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
            </div>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary, flex: 1 }}>Personalizar pedido</span>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textMuted }}>5/7</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.textPrimary }}>Tigela Premium</div>
              <div style={{ fontFamily: F, fontSize: 13, color: C.textSecond, marginTop: 3 }}>Açaí 400ml · base cremosa</div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 6 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.floresta} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.floresta }}>+11 pts neste pedido</span>
              </div>
            </div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.textPrimary, flexShrink: 0 }}>R$ 32,90</div>
          </div>
        </div>

        <div style={{ height: 8, background: C.bg }} />

        {groups.map((g, gi) => (
          <div key={gi}>
            <div style={{ padding: "16px 20px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary }}>{g.name}</div>
                <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>{g.rule}</div>
              </div>
              <div style={{ background: C.purpleLight, borderRadius: 99, padding: "3px 10px" }}>
                <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: C.acaiLight }}>
                  {g.items.filter(it => selections[it.label]).length}/{g.max}
                </span>
              </div>
            </div>
            {g.items.map((it, ii) => {
              const checked = !!selections[it.label];
              return (
                <div key={ii} onClick={() => toggle(g.name, it.label, g.max)} style={{ display: "flex", alignItems: "center", padding: "12px 20px", borderBottom: `1px solid ${C.border}`, cursor: "pointer" }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", border: `2px solid ${checked ? C.acaiLight : C.border}`, background: checked ? C.acaiLight : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginRight: 14 }}>
                    {checked && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="3" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>}
                  </div>
                  <span style={{ flex: 1, fontFamily: F, fontSize: 15, fontWeight: 500, color: C.textPrimary }}>{it.label}</span>
                  {it.price && <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textSecond }}>{it.price}</span>}
                </div>
              );
            })}
            {gi < groups.length - 1 && <div style={{ height: 8, background: C.bg }} />}
          </div>
        ))}

        <div style={{ padding: "14px 20px" }}>
          <div style={{ background: "#F4E6C6", borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, border: "1px solid #E8C898" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.terra} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.acaiMedium }}>+11 pontos neste pedido</span>
            <div style={{ flex: 1 }} />
            <span style={{ fontFamily: F, fontSize: 11, color: C.textSecond }}>2× hoje</span>
          </div>
        </div>

        <div style={{ padding: "0 20px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: C.textPrimary }}>Quantidade</span>
          <div style={{ display: "flex", alignItems: "center", background: C.bg, borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden" }}>
            <div onClick={() => qty > 1 && setQty(q => q - 1)} style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.textSecond }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14" /></svg>
            </div>
            <div style={{ width: 36, height: 40, display: "flex", alignItems: "center", justifyContent: "center", borderLeft: `1px solid ${C.border}`, borderRight: `1px solid ${C.border}` }}>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary }}>{qty}</span>
            </div>
            <div onClick={() => setQty(q => q + 1)} style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.textSecond }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: C.surface, borderTop: `1px solid ${C.border}`, padding: "12px 20px 30px" }}>
        <div style={{ background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 8px 24px rgba(207,96,58,0.35)", cursor: "pointer" }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: "#F4E6C6" }}>Adicionar à sacola</span>
          <div style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(244,230,198,0.4)" }} />
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: "#F4E6C6" }}>R$ {total}</span>
        </div>
      </div>
    </div>
  );
}
