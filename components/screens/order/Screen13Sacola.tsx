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

export default function Screen13Sacola() {
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const [items, setItems] = useState([
    { name: "Tigela Premium", opts: "Banana · Granola · Leite condensado", price: 32.90, qty: 1 },
    { name: "Smoothie Açaí", opts: "Sem toppings", price: 18.90, qty: 1 },
  ]);

  const changeQty = (i: number, delta: number) => setItems(prev => prev.map((it, idx) => idx === i ? { ...it, qty: Math.max(1, it.qty + delta) } : it));
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const discount = applied ? 5 : 0;
  const delivery = 4.90;
  const total = (subtotal - discount + delivery).toFixed(2).replace(".", ",");
  const pts = Math.round(subtotal * 0.4);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <StepHeader title="Sua sacola" step={6} />

      <div style={{ position: "absolute", top: 130, bottom: 86, left: 0, right: 0, overflowY: "auto" }}>
        <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
          {items.map((it, i) => (
            <div key={i} style={{ background: C.surface, borderRadius: 16, padding: "14px 16px", border: `1px solid ${C.border}`, display: "flex", gap: 12 }}>
              <div style={{ width: 56, height: 56, borderRadius: 12, background: "repeating-linear-gradient(-45deg, #F4E6C6 0px, #F4E6C6 6px, #EDD8B4 6px, #EDD8B4 12px)", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: C.textPrimary, marginBottom: 2 }}>{it.name}</div>
                <div style={{ fontFamily: F, fontSize: 11, color: C.textSecond, marginBottom: 8 }}>{it.opts}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: F, fontWeight: 800, fontSize: 15, color: C.textPrimary }}>R$ {(it.price * it.qty).toFixed(2).replace(".", ",")}</span>
                  <div style={{ display: "flex", alignItems: "center", background: C.bg, borderRadius: 10, border: `1px solid ${C.border}`, overflow: "hidden" }}>
                    <div onClick={() => changeQty(i, -1)} style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.textSecond }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14" /></svg>
                    </div>
                    <div style={{ width: 28, height: 32, display: "flex", alignItems: "center", justifyContent: "center", borderLeft: `1px solid ${C.border}`, borderRight: `1px solid ${C.border}` }}>
                      <span style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: C.textPrimary }}>{it.qty}</span>
                    </div>
                    <div onClick={() => changeQty(i, 1)} style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.textSecond }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ padding: "0 20px", fontFamily: F, fontSize: 13, fontWeight: 700, color: C.textSecond, marginBottom: 8 }}>Adicionar mais</div>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 20px", scrollbarWidth: "none" }}>
            {[{ n: "Água mineral", p: "R$ 5,00" }, { n: "Granola extra", p: "R$ 3,00" }, { n: "Suco natural", p: "R$ 9,90" }].map((x, i) => (
              <div key={i} style={{ minWidth: 110, background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`, padding: "10px 12px", flexShrink: 0, display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ width: "100%", height: 52, background: "repeating-linear-gradient(-45deg, #F4E6C6 0px, #F4E6C6 6px, #EDD8B4 6px, #EDD8B4 12px)", borderRadius: 8 }} />
                <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: C.textPrimary }}>{x.n}</span>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: F, fontSize: 11, fontWeight: 800, color: C.textPrimary }}>{x.p}</span>
                  <div style={{ width: 22, height: 22, borderRadius: 7, background: C.terra, display: "flex", alignItems: "center", justifyContent: "center", color: "#F4E6C6" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 8, background: C.bg }} />

        <div style={{ padding: "16px 20px", background: C.surface }}>
          <div style={{ fontFamily: F, fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 10 }}>Cupom de desconto</div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1, background: C.bg, border: `1.5px solid ${applied ? C.floresta : C.border}`, borderRadius: 12, padding: "12px 14px" }}>
              <input value={applied ? "BEMVINDO5" : coupon} onChange={e => setCoupon(e.target.value)} placeholder="Digite o código" style={{ width: "100%", border: "none", outline: "none", fontFamily: F, fontSize: 14, color: C.textPrimary, background: "transparent" }} />
            </div>
            <div onClick={() => { setApplied(a => !a); if (!applied) setCoupon("BEMVINDO5"); }} style={{ background: applied ? C.floresta : C.acaiMedium, borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", cursor: "pointer" }}>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#F4E6C6" }}>{applied ? "Remover" : "Aplicar"}</span>
            </div>
          </div>
          {applied && <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.floresta, marginTop: 6 }}>✓ Cupom BEMVINDO5 aplicado · R$ 5,00 de desconto</div>}
        </div>

        <div style={{ height: 8, background: C.bg }} />

        <div style={{ padding: "16px 20px", background: C.surface }}>
          {[["Subtotal", `R$ ${subtotal.toFixed(2).replace(".", ",")}`], ["Desconto", applied ? "− R$ 5,00" : "R$ 0,00"], ["Taxa de entrega", `R$ ${delivery.toFixed(2).replace(".", ",")}`]].map(([k, v], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: F, fontSize: 14, color: C.textSecond }}>{k}</span>
              <span style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: k === "Desconto" && applied ? C.floresta : C.textPrimary }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: C.border, margin: "10px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: F, fontSize: 16, fontWeight: 700, color: C.textPrimary }}>Total</span>
            <span style={{ fontFamily: F, fontSize: 20, fontWeight: 800, color: C.textPrimary }}>R$ {total}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.floresta} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.floresta }}>+{pts} pontos serão creditados após a confirmação</span>
          </div>
        </div>
        <div style={{ height: 20 }} />
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: C.surface, borderTop: `1px solid ${C.border}`, padding: "12px 20px 30px" }}>
        <div style={{ background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 8px 24px rgba(207,96,58,0.35)", cursor: "pointer" }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: "#F4E6C6" }}>Ir para pagamento · R$ {total}</span>
        </div>
      </div>
    </div>
  );
}
