"use client";
import { useState } from "react";
import { A, F, BrowserChrome, Topbar, Table, Badge, Btn } from "./AdminPrimitives";

const typeColors: Record<string, string> = { PERCENT: "#511927", FIXED: "#CF603A", CASHBACK: "#69703D", FREE: "#D4A017" };

const campaigns = [
  { code: "BEMVINDO5", type: "FIXED",    value: "R$ 5,00",  uses: "142/∞",   conv: "68%", status: "ativa",     expires: "30/05" },
  { code: "CLUBEJB",   type: "CASHBACK", value: "5%",        uses: "89/200",  conv: "44%", status: "ativa",     expires: "31/05" },
  { code: "FRETE0",    type: "FIXED",    value: "Frete",     uses: "56/100",  conv: "56%", status: "ativa",     expires: "25/05" },
  { code: "JADE20",    type: "PERCENT",  value: "20%",       uses: "200/200", conv: "82%", status: "encerrada", expires: "01/05" },
  { code: "FREEPROD",  type: "FREE",     value: "Produto",   uses: "30/50",   conv: "60%", status: "ativa",     expires: "15/06" },
];

const miniKpis = [
  { label: "Emitidos", value: "517" },
  { label: "Pegos", value: "312" },
  { label: "Utilizados", value: "219" },
  { label: "Ticket c/ cupom", value: "R$ 47,20" },
];

function CuponsContent() {
  const [showForm, setShowForm] = useState(true);
  const [type, setType] = useState("PERCENT");

  const rows = campaigns.map(c => [
    <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 13, color: A.textH, letterSpacing: 0.5 }}>{c.code}</span>,
    <span style={{ background: `${typeColors[c.type]}22`, color: typeColors[c.type], borderRadius: 99, padding: "3px 8px", fontFamily: F, fontSize: 11, fontWeight: 700 }}>{c.type}</span>,
    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: A.textH }}>{c.value}</span>,
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 60, height: 5, background: A.border, borderRadius: 99, overflow: "hidden" }}>
        <div style={{ width: c.uses.includes("∞") ? "40%" : `${(parseInt(c.uses) / parseInt(c.uses.split("/")[1])) * 100}%`, height: "100%", background: A.primary, borderRadius: 99 }} />
      </div>
      <span style={{ fontFamily: F, fontSize: 12, color: A.textM }}>{c.uses}</span>
    </div>,
    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: parseInt(c.conv) > 60 ? A.success : A.textB }}>{c.conv}</span>,
    <Badge label={c.status} color={c.status === "ativa" ? "green" : "gray"} />,
    <span style={{ fontFamily: F, fontSize: 12, color: A.textM }}>{c.expires}</span>,
    <div style={{ display: "flex", gap: 5 }}><Btn label="Editar" variant="outline" small /><Btn label="Pausar" variant="danger" small /></div>,
  ]);

  return (
    <div style={{ flex: 1, height: 900, display: "flex", flexDirection: "column", background: A.bg, overflow: "hidden" }}>
      <Topbar title="Gestão de Cupons" breadcrumb="5 campanhas ativas" action={<Btn label="+ Nova campanha" variant="primary" />} />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 12 }}>
            {miniKpis.map((k, i) => (
              <div key={i} style={{ flex: 1, background: A.surface, borderRadius: 10, padding: "14px 16px", border: `1px solid ${A.border}` }}>
                <div style={{ fontFamily: F, fontSize: 11, color: A.textM, marginBottom: 8 }}>{k.label}</div>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: A.textH }}>{k.value}</span>
              </div>
            ))}
          </div>
          <Table headers={["Código", "Tipo", "Valor", "Uso", "Conv.", "Status", "Validade", ""]} rows={rows} />
        </div>

        {showForm && (
          <div style={{ width: 320, background: A.surface, borderLeft: `1px solid ${A.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
            <div style={{ padding: "18px 20px 14px", borderBottom: `1px solid ${A.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH }}>Nova campanha</span>
              <div onClick={() => setShowForm(false)} style={{ cursor: "pointer", color: A.textM }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 8 }}>TIPO</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                  {["PERCENT", "FIXED", "FREE", "CASHBACK"].map(t => (
                    <div key={t} onClick={() => setType(t)} style={{ padding: "8px", borderRadius: 8, border: `1.5px solid ${type === t ? typeColors[t] : A.border}`, background: type === t ? `${typeColors[t]}15` : "transparent", cursor: "pointer", textAlign: "center" }}>
                      <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: type === t ? typeColors[t] : A.textM }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
              {[["Código", "NOVOCUPOM"], ["Valor", "10,00"], ["Pedido mínimo", "R$ 20,00"], ["Validade", "2025-06-30"], ["Limite de uso", "100"]].map(([l, v], i) => (
                <div key={i}>
                  <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 4 }}>{l}</label>
                  <div style={{ background: A.bg, border: `1.5px solid ${A.border}`, borderRadius: 8, padding: "9px 12px", fontFamily: F, fontSize: 13, color: A.textB }}>{v}</div>
                </div>
              ))}
              <div>
                <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 8 }}>NÍVEL CLUBE</label>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {["Todos", "Bronze", "Silver", "Gold", "Platinum"].map((l, i) => (
                    <div key={i} style={{ borderRadius: 99, padding: "4px 10px", background: i === 0 ? A.primary : A.bg, border: `1px solid ${i === 0 ? A.primary : A.border}`, cursor: "pointer" }}>
                      <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: i === 0 ? "#fff" : A.textM }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ padding: "14px 20px", borderTop: `1px solid ${A.border}`, display: "flex", gap: 10 }}>
              <Btn label="Cancelar" variant="outline" />
              <div style={{ flex: 1 }}><Btn label="Criar campanha" variant="primary" /></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Screen37Cupons() {
  return (
    <BrowserChrome activeNav="cupons">
      <CuponsContent />
    </BrowserChrome>
  );
}
