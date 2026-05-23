"use client";
import { useState } from "react";
import { A, F, BrowserChrome, Topbar, Table, Badge, Toggle, Btn } from "./AdminPrimitives";

const stores = [
  { name: "Jungle Berry Pinheiros",   cnpj: "12.345.678/0001-01", radius: 5.0, open: true,  orders: 9, status: "Ativa" },
  { name: "Jungle Berry Jardins",     cnpj: "12.345.678/0002-02", radius: 4.5, open: true,  orders: 5, status: "Ativa" },
  { name: "Jungle Berry V. Madalena", cnpj: "12.345.678/0003-03", radius: 3.5, open: true,  orders: 9, status: "Ativa" },
  { name: "Jungle Berry Moema",       cnpj: "12.345.678/0004-04", radius: 4.0, open: false, orders: 0, status: "Inativa" },
  { name: "Jungle Berry Itaim Bibi",  cnpj: "12.345.678/0005-05", radius: 5.0, open: true,  orders: 3, status: "Ativa" },
];

function LojaContent() {
  const [editPanel, setEditPanel] = useState(true);

  const rows = stores.map(s => [
    <div>
      <div style={{ fontFamily: F, fontWeight: 700, fontSize: 13, color: A.textH }}>{s.name}</div>
      <div style={{ fontFamily: F, fontSize: 11, color: A.textM }}>{s.cnpj}</div>
    </div>,
    <Toggle on={s.open} />,
    <Badge label={s.status} color={s.open ? "green" : "gray"} />,
    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: A.textB }}>{s.radius} km</span>,
    s.open ? <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: s.orders > 5 ? A.primary : A.textB }}>{s.orders} pedidos</span> : <span style={{ color: A.textM }}>—</span>,
    <div style={{ display: "flex", gap: 6 }}>
      <Btn label="Editar" variant="outline" small />
      <Btn label={s.open ? "Desativar" : "Ativar"} variant={s.open ? "danger" : "ghost"} small />
    </div>,
  ]);

  return (
    <div style={{ flex: 1, height: 900, display: "flex", flexDirection: "column", background: A.bg, overflow: "hidden" }}>
      <Topbar title="Gestão de Lojas" breadcrumb="5 unidades cadastradas" action={<Btn label="+ Nova loja" variant="primary" />} />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ flex: 1, background: A.surface, border: `1.5px solid ${A.border}`, borderRadius: 8, padding: "9px 14px", display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={A.textM} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <span style={{ fontFamily: F, fontSize: 13, color: A.textM }}>Buscar loja...</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn label="Todas" variant="primary" small />
              <Btn label="Ativas" variant="outline" small />
              <Btn label="Inativas" variant="outline" small />
            </div>
          </div>
          <Table headers={["Loja / CNPJ", "Aberta agora", "Status", "Raio entrega", "Pedidos ativos", "Ações"]} rows={rows} />
        </div>

        {editPanel && (
          <div style={{ width: 340, background: A.surface, borderLeft: `1px solid ${A.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
            <div style={{ padding: "18px 20px 14px", borderBottom: `1px solid ${A.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH }}>Editar loja</span>
              <div onClick={() => setEditPanel(false)} style={{ cursor: "pointer", color: A.textM }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ fontFamily: F, fontWeight: 700, fontSize: 13, color: A.textH, marginBottom: -4 }}>Jungle Berry Pinheiros</div>
              {[["Nome da loja", "Jungle Berry Pinheiros"], ["CNPJ", "12.345.678/0001-01"], ["Telefone", "(11) 3456-7890"], ["Endereço", "Rua dos Pinheiros, 488"], ["Bairro", "Pinheiros"], ["CEP", "05422-000"]].map(([l, v], i) => (
                <div key={i}>
                  <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 4 }}>{l}</label>
                  <div style={{ background: A.bg, border: `1.5px solid ${A.border}`, borderRadius: 8, padding: "9px 12px", fontFamily: F, fontSize: 13, color: A.textB }}>{v}</div>
                </div>
              ))}
              <div>
                <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 4 }}>Raio de entrega (km)</label>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <input type="range" min="1" max="10" defaultValue="5" style={{ flex: 1, accentColor: A.primary } as React.CSSProperties} />
                  <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: A.primary, minWidth: 40 }}>5,0 km</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 4 }}>Aceita pgto. entrega</label>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Toggle on={true} /><span style={{ fontFamily: F, fontSize: 12, color: A.textB }}>Sim</span></div>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: A.textM, display: "block", marginBottom: 4 }}>Delivery ativo</label>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Toggle on={true} /><span style={{ fontFamily: F, fontSize: 12, color: A.textB }}>Sim</span></div>
                </div>
              </div>
            </div>
            <div style={{ padding: "14px 20px", borderTop: `1px solid ${A.border}`, display: "flex", gap: 10 }}>
              <Btn label="Cancelar" variant="outline" />
              <div style={{ flex: 1 }}><Btn label="Salvar alterações" variant="primary" /></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Screen35Lojas() {
  return (
    <BrowserChrome activeNav="lojas">
      <LojaContent />
    </BrowserChrome>
  );
}
