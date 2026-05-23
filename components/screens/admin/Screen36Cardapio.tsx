"use client";
import { useState } from "react";
import { A, F, BrowserChrome, Topbar, Toggle, Btn } from "./AdminPrimitives";

const categories = ["Tigelas", "Smoothies", "Combos", "Bebidas", "Toppings"];
const products: Record<string, { name: string; price: string; status: boolean; stores: string }[]> = {
  Tigelas:  [
    { name: "Tigela Tradicional", price: "R$ 24,90", status: true,  stores: "Todas" },
    { name: "Tigela Premium",     price: "R$ 32,90", status: true,  stores: "Todas" },
    { name: "Tigela XL",          price: "R$ 42,90", status: true,  stores: "Todas" },
    { name: "Tigela Tropical",    price: "R$ 29,90", status: false, stores: "Pinheiros, Jardins" },
  ],
  Smoothies: [
    { name: "Smoothie Açaí",  price: "R$ 18,90", status: true, stores: "Todas" },
    { name: "Smoothie Power", price: "R$ 24,90", status: true, stores: "Todas" },
  ],
  Combos:   [{ name: "Combo Duplo",    price: "R$ 44,90", status: true, stores: "Todas" }],
  Bebidas:  [{ name: "Água mineral",   price: "R$ 5,00",  status: true, stores: "Todas" }, { name: "Suco natural", price: "R$ 9,90", status: true, stores: "Todas" }],
  Toppings: [{ name: "Granola",        price: "R$ 3,00",  status: true, stores: "Todas" }, { name: "Leite condensado", price: "R$ 2,00", status: true, stores: "Todas" }],
};

function CardapioContent() {
  const [cat, setCat] = useState("Tigelas");
  const [editProduct, setEditProduct] = useState(true);
  const list = products[cat] ?? [];

  return (
    <div style={{ flex: 1, height: 900, display: "flex", flexDirection: "column", background: A.bg, overflow: "hidden" }}>
      <Topbar title="Gestão de Cardápio" breadcrumb="5 categorias · 11 produtos" action={
        <div style={{ display: "flex", gap: 10 }}>
          <Btn label="+ Categoria" variant="outline" />
          <Btn label="+ Produto" variant="primary" />
        </div>
      } />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ width: 200, background: A.surface, borderRight: `1px solid ${A.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${A.border}` }}>
            <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: A.textM, textTransform: "uppercase", letterSpacing: 0.8 }}>Categorias</span>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
            {categories.map((c, i) => (
              <div key={i} onClick={() => setCat(c)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", borderRadius: 7, background: cat === c ? "#F5E0E6" : "transparent", cursor: "pointer", marginBottom: 2 }}>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: cat === c ? 700 : 500, color: cat === c ? "#912942" : A.textB }}>{c}</span>
                <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>{(products[c] ?? []).length}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ flex: 1, background: A.surface, border: `1.5px solid ${A.border}`, borderRadius: 8, padding: "9px 14px", display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={A.textM} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <span style={{ fontFamily: F, fontSize: 13, color: A.textM }}>Buscar em {cat}...</span>
            </div>
            <Btn label="Disponível" variant="outline" small />
            <Btn label="Indisponível" variant="outline" small />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
            {list.map((p, i) => (
              <div key={i} onClick={() => setEditProduct(true)} style={{ background: A.surface, borderRadius: 12, border: `1.5px solid ${i === 0 && editProduct ? "#912942" : A.border}`, overflow: "hidden", cursor: "pointer", boxShadow: i === 0 && editProduct ? "0 0 0 3px #F5E0E6" : "none" }}>
                <div style={{ height: 100, background: "repeating-linear-gradient(-45deg, #F5E8E0 0px, #F5E8E0 8px, #EDD8C8 8px, #EDD8C8 16px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: "monospace", fontSize: 9, color: "#9A8070" }}>foto · 800×600</span>
                </div>
                <div style={{ padding: "12px 12px 10px" }}>
                  <div style={{ fontFamily: F, fontWeight: 700, fontSize: 13, color: A.textH, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontFamily: F, fontWeight: 800, fontSize: 14, color: A.textH }}>{p.price}</span>
                    <Toggle on={p.status} small />
                  </div>
                  <div style={{ fontFamily: F, fontSize: 11, color: A.textM }}>{p.stores}</div>
                </div>
              </div>
            ))}
            <div style={{ background: "transparent", borderRadius: 12, border: `1.5px dashed ${A.border}`, height: 180, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", gap: 8 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={A.textM} strokeWidth="1.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: A.textM }}>Adicionar produto</span>
            </div>
          </div>
        </div>

        {editProduct && (
          <div style={{ width: 320, background: A.surface, borderLeft: `1px solid ${A.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
            <div style={{ padding: "18px 20px 14px", borderBottom: `1px solid ${A.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH }}>Editar produto</span>
              <div onClick={() => setEditProduct(false)} style={{ cursor: "pointer", color: A.textM }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ height: 100, background: "repeating-linear-gradient(-45deg, #F5E8E0 0px, #F5E8E0 8px, #EDD8C8 8px, #EDD8C8 16px)", borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, cursor: "pointer", border: `1.5px dashed ${A.border}` }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={A.textM} strokeWidth="1.8" strokeLinecap="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>Upload · Supabase Storage</span>
              </div>
              {[["Nome", "Tigela Tradicional"], ["Descrição", "Açaí 300ml · granola · banana"], ["Preço base", "24,90"], ["Categoria", "Tigelas"]].map(([l, v], i) => (
                <div key={i}>
                  <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 4 }}>{l}</label>
                  <div style={{ background: A.bg, border: `1.5px solid ${A.border}`, borderRadius: 8, padding: "9px 12px", fontFamily: F, fontSize: 13, color: A.textB }}>{v}</div>
                </div>
              ))}
              <div>
                <div style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: A.textM, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8 }}>Grupos de toppings</div>
                {[{ g: "Frutas", min: 0, max: 3 }, { g: "Complementos", min: 0, max: 2 }].map((t, i) => (
                  <div key={i} style={{ background: A.bg, borderRadius: 8, padding: "8px 12px", marginBottom: 6, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: A.textH }}>{t.g}</div>
                      <div style={{ fontFamily: F, fontSize: 11, color: A.textM }}>min {t.min} · max {t.max}</div>
                    </div>
                    <Btn label="Editar" variant="outline" small />
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Toggle on={true} /><span style={{ fontFamily: F, fontSize: 13, color: A.textB }}>Disponível em todas as lojas</span>
              </div>
            </div>
            <div style={{ padding: "14px 20px", borderTop: `1px solid ${A.border}`, display: "flex", gap: 10 }}>
              <Btn label="Excluir" variant="danger" />
              <div style={{ flex: 1 }}><Btn label="Salvar" variant="primary" /></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Screen36Cardapio() {
  return (
    <BrowserChrome activeNav="cardapio">
      <CardapioContent />
    </BrowserChrome>
  );
}
