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

type ProductItem = { name: string; desc: string; price: string; pts: number; tag: string | null };

const products: Record<string, ProductItem[]> = {
  Tigelas: [
    { name: "Tigela Tradicional", desc: "Açaí 300ml · granola · banana", price: "R$ 24,90", pts: 8, tag: "+ pedido" },
    { name: "Tigela Premium", desc: "Açaí 400ml · 3 toppings à escolha", price: "R$ 32,90", pts: 11, tag: null },
    { name: "Tigela XL", desc: "Açaí 500ml · 4 toppings · granola extra", price: "R$ 42,90", pts: 14, tag: null },
    { name: "Tigela Tropical", desc: "Açaí 350ml · manga · maracujá · coco", price: "R$ 29,90", pts: 10, tag: "Novo" },
  ],
  Smoothies: [
    { name: "Smoothie Açaí", desc: "Açaí + leite de amêndoas 500ml", price: "R$ 18,90", pts: 6, tag: null },
    { name: "Smoothie Power", desc: "Açaí + whey + banana 600ml", price: "R$ 24,90", pts: 8, tag: null },
  ],
  Combos: [
    { name: "Combo Duplo", desc: "2 Tigelas Tradicionais + 2 bebidas", price: "R$ 44,90", pts: 15, tag: "Oferta" },
  ],
  Bebidas: [
    { name: "Água mineral", desc: "500ml", price: "R$ 5,00", pts: 1, tag: null },
    { name: "Suco natural", desc: "Laranja ou limão 300ml", price: "R$ 9,90", pts: 3, tag: null },
  ],
  Toppings: [
    { name: "Granola", desc: "Porção extra 50g", price: "R$ 3,00", pts: 1, tag: null },
    { name: "Leite condensado", desc: "Sachê 30g", price: "R$ 2,00", pts: 1, tag: null },
  ],
};

export default function Screen11Cardapio() {
  const [cat, setCat] = useState("Tigelas");
  const cats = ["Tigelas", "Smoothies", "Combos", "Bebidas", "Toppings"];
  const list = products[cat] || [];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <StepHeader title="Jungle Berry Pinheiros" step={4} />

      <div style={{ padding: "0 20px 12px" }}>
        <div style={{ background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "11px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input placeholder="Buscar produto..." style={{ border: "none", outline: "none", flex: 1, fontFamily: F, fontSize: 14, color: C.textPrimary, background: "transparent" }} />
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, padding: "0 20px 14px", overflowX: "auto", scrollbarWidth: "none" }}>
        {cats.map(c => (
          <div key={c} onClick={() => setCat(c)} style={{ borderRadius: 99, padding: "8px 16px", background: cat === c ? C.acaiMedium : C.surface, border: `1.5px solid ${cat === c ? C.acaiMedium : C.border}`, cursor: "pointer", flexShrink: 0 }}>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: cat === c ? "#F4E6C6" : C.textSecond }}>{c}</span>
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", top: 248, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "0 20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        {list.map((p, i) => (
          <div key={i} style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, display: "flex", overflow: "hidden" }}>
            <div style={{ flex: 1, padding: "14px 14px 14px 16px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary, flex: 1 }}>{p.name}</span>
                {p.tag && <div style={{ background: p.tag === "Novo" ? C.floresta : p.tag === "Oferta" ? C.terra : C.acaiMedium, borderRadius: 99, padding: "2px 8px", marginLeft: 8, flexShrink: 0 }}><span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: "#F4E6C6" }}>{p.tag}</span></div>}
              </div>
              <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginBottom: 8, lineHeight: 1.4 }}>{p.desc}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: C.textPrimary }}>{p.price}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={C.floresta} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                    <span style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: C.floresta }}>+{p.pts} pts</span>
                  </div>
                </div>
                <div style={{ width: 34, height: 34, borderRadius: 11, background: "linear-gradient(145deg, #D97050, #CF603A)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F4E6C6", cursor: "pointer", boxShadow: "0 3px 10px rgba(207,96,58,0.35)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </div>
              </div>
            </div>
            <div style={{ width: 90, background: "repeating-linear-gradient(-45deg, #F4E6C6 0px, #F4E6C6 7px, #EDD8B4 7px, #EDD8B4 14px)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: "monospace", fontSize: 8, color: C.textMuted, writingMode: "vertical-rl" }}>foto</span>
            </div>
          </div>
        ))}
        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
