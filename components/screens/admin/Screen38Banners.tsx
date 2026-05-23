"use client";
import { useState } from "react";
import { A, F, BrowserChrome, Topbar, Badge, Btn } from "./AdminPrimitives";

const banners = [
  { title: "2x Pontos — Fim de semana", link: "Cupom · PONTOS2X",    period: "20/05 – 25/05", status: "ativa",     order: 1 },
  { title: "Tigela Tropical — Novo!",   link: "Produto · Tigela XL", period: "18/05 – 31/05", status: "ativa",     order: 2 },
  { title: "Cupom Boas-vindas",         link: "Cupom · BEMVINDO5",   period: "01/05 – 31/05", status: "ativa",     order: 3 },
  { title: "Promoção Dia das Mães",     link: "URL externa",          period: "01/05 – 12/05", status: "encerrada", order: 4 },
];

function BannersContent() {
  const [selected, setSelected] = useState(0);

  return (
    <div style={{ flex: 1, height: 900, display: "flex", flexDirection: "column", background: A.bg, overflow: "hidden" }}>
      <Topbar title="Gestão de Banners" breadcrumb="3 banners ativos · 1 encerrado" action={<Btn label="+ Novo banner" variant="primary" />} />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: F, fontSize: 12, color: A.textM }}>Arraste para reordenar · Clique para editar</div>
          {banners.map((b, i) => (
            <div key={i} onClick={() => setSelected(i)} style={{ background: A.surface, borderRadius: 12, border: `1.5px solid ${selected === i ? "#912942" : A.border}`, overflow: "hidden", cursor: "pointer", display: "flex", boxShadow: selected === i ? "0 0 0 3px #F5E0E6" : "none" }}>
              <div style={{ width: 44, background: "#F8F4F0", display: "flex", alignItems: "center", justifyContent: "center", borderRight: `1px solid ${A.border}`, color: A.textM, flexShrink: 0 }}>
                <svg width="14" height="20" viewBox="0 0 14 20" fill="none"><circle cx="4" cy="4" r="2" fill="currentColor"/><circle cx="10" cy="4" r="2" fill="currentColor"/><circle cx="4" cy="10" r="2" fill="currentColor"/><circle cx="10" cy="10" r="2" fill="currentColor"/><circle cx="4" cy="16" r="2" fill="currentColor"/><circle cx="10" cy="16" r="2" fill="currentColor"/></svg>
              </div>
              <div style={{ width: 160, height: 76, background: "repeating-linear-gradient(-45deg, #F5E8E0 0px, #F5E8E0 8px, #EDD8C8 8px, #EDD8C8 16px)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "monospace", fontSize: 9, color: "#9A8070" }}>preview</span>
              </div>
              <div style={{ flex: 1, padding: "12px 16px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 13, color: A.textH }}>{b.title}</span>
                  <Badge label={b.status} color={b.status === "ativa" ? "green" : "gray"} />
                </div>
                <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>Vínculo: {b.link}</span>
                <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>Período: {b.period}</span>
              </div>
              <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between", flexShrink: 0 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: A.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: F, fontSize: 11, fontWeight: 800, color: "#fff" }}>{b.order}</span>
                </div>
                <div style={{ display: "flex", gap: 5 }}><Btn label="Editar" variant="outline" small /><Btn label="Pausar" variant="danger" small /></div>
              </div>
            </div>
          ))}
          <div style={{ background: "transparent", borderRadius: 12, border: `1.5px dashed ${A.border}`, padding: "18px", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={A.textM} strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: A.textM }}>Adicionar novo banner</span>
          </div>
        </div>

        <div style={{ width: 320, background: A.surface, borderLeft: `1px solid ${A.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "18px 20px 14px", borderBottom: `1px solid ${A.border}` }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH }}>Editar banner</span>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ height: 100, background: "repeating-linear-gradient(-45deg, #F5E8E0 0px, #F5E8E0 8px, #EDD8C8 8px, #EDD8C8 16px)", borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, cursor: "pointer", border: `1.5px dashed ${A.border}` }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={A.textM} strokeWidth="1.5" strokeLinecap="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>Upload · 1280×480px</span>
            </div>
            {[["Título interno", "2x Pontos — Fim de semana"], ["Data início", "2025-05-20"], ["Data fim", "2025-05-25"]].map(([l, v], i) => (
              <div key={i}>
                <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 4 }}>{l}</label>
                <div style={{ background: A.bg, border: `1.5px solid ${A.border}`, borderRadius: 8, padding: "9px 12px", fontFamily: F, fontSize: 13, color: A.textB }}>{v}</div>
              </div>
            ))}
            <div>
              <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 8 }}>VINCULAR A</label>
              {["Cupom", "Produto", "Categoria", "URL externa"].map((o, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 16, height: 16, borderRadius: 3, border: `2px solid ${i === 0 ? A.primary : A.border}`, background: i === 0 ? A.primary : "transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {i === 0 && <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>}
                  </div>
                  <span style={{ fontFamily: F, fontSize: 12, color: A.textB }}>{o}</span>
                </div>
              ))}
              <div style={{ background: A.bg, border: `1.5px solid ${A.border}`, borderRadius: 8, padding: "9px 12px", fontFamily: F, fontSize: 13, color: A.textB, marginTop: 6 }}>PONTOS2X</div>
            </div>
          </div>
          <div style={{ padding: "14px 20px", borderTop: `1px solid ${A.border}`, display: "flex", gap: 10 }}>
            <Btn label="Cancelar" variant="outline" />
            <div style={{ flex: 1 }}><Btn label="Salvar" variant="primary" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Screen38Banners() {
  return (
    <BrowserChrome activeNav="banners">
      <BannersContent />
    </BrowserChrome>
  );
}
