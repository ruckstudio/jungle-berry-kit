"use client";
import { useState } from "react";
import { A, F, BrowserChrome, Topbar, Btn } from "./AdminPrimitives";

type OrderStatus = "recebido" | "preparo" | "pronto" | "entregue";

const flow: OrderStatus[] = ["recebido", "preparo", "pronto", "entregue"];

const cfg: Record<OrderStatus, { label: string; color: string; btn: string | null }> = {
  recebido: { label: "Recebido",   color: A.kpi4,    btn: "Aceitar" },
  preparo:  { label: "Em preparo", color: A.primary,  btn: "Pronto" },
  pronto:   { label: "Pronto",     color: A.success,  btn: "Entregue" },
  entregue: { label: "Entregue",   color: A.textM,    btn: null },
};

const initialOrders: { id: string; items: string; mode: string; pay: string; elapsed: string; status: OrderStatus; late: boolean }[] = [
  { id: "#4921", items: "Tigela Premium + Smoothie", mode: "Retirada", pay: "PIX",    elapsed: "02:14", status: "recebido", late: false },
  { id: "#4920", items: "Tigela XL x 2",             mode: "Delivery", pay: "Cartão", elapsed: "05:42", status: "preparo",  late: false },
  { id: "#4919", items: "Tigela Tradicional",         mode: "Retirada", pay: "PIX",    elapsed: "08:10", status: "preparo",  late: false },
  { id: "#4918", items: "Tigela Premium",             mode: "Retirada", pay: "PIX",    elapsed: "14:33", status: "pronto",   late: true },
  { id: "#4917", items: "Smoothie Açaí x 3",         mode: "Delivery", pay: "PIX",    elapsed: "03:05", status: "recebido", late: false },
];

function OperacaoContent() {
  const [store, setStore] = useState("Pinheiros");
  const [orders, setOrders] = useState(initialOrders);

  const advance = (id: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      const idx = flow.indexOf(o.status);
      return { ...o, status: idx < flow.length - 1 ? flow[idx + 1] : o.status };
    }));
  };

  const statusCounts = (s: OrderStatus) => orders.filter(o => o.status === s).length;

  return (
    <div style={{ flex: 1, height: 900, display: "flex", flexDirection: "column", background: A.bg, overflow: "hidden" }}>
      <Topbar title="Operação de Pedidos" breadcrumb="Tempo real · WebSocket ativo" action={
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: A.success }} />
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: A.success }}>WS conectado</span>
          </div>
          <div style={{ background: "#FFF0EE", border: `1px solid ${A.danger}33`, borderRadius: 8, padding: "7px 14px" }}>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: A.danger }}>Som ativado</span>
          </div>
        </div>
      } />
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["Pinheiros", "Jardins", "V. Madalena"].map(s => (
              <div key={s} onClick={() => setStore(s)} style={{ padding: "7px 14px", borderRadius: 99, background: store === s ? A.primary : A.surface, border: `1.5px solid ${store === s ? A.primary : A.border}`, cursor: "pointer" }}>
                <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: store === s ? "#fff" : A.textB }}>{s}</span>
              </div>
            ))}
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
            {([["Recebidos", A.kpi4, "recebido"], ["Em preparo", A.primary, "preparo"], ["Prontos", A.success, "pronto"]] as [string, string, OrderStatus][]).map(([l, c, s], i) => (
              <div key={i} style={{ background: A.surface, borderRadius: 8, padding: "7px 14px", border: `1px solid ${A.border}`, display: "flex", alignItems: "center", gap: 7 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: c }} />
                <span style={{ fontFamily: F, fontSize: 12, color: A.textM }}>{l}</span>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: c }}>{statusCounts(s)}</span>
              </div>
            ))}
          </div>
        </div>

        {orders.map(o => {
          const c = cfg[o.status];
          return (
            <div key={o.id} style={{ background: A.surface, borderRadius: 12, padding: "16px 20px", border: `1.5px solid ${o.late ? `${A.danger}55` : A.border}`, display: "flex", alignItems: "center", gap: 18, boxShadow: o.late ? `0 0 0 3px ${A.danger}15` : "none" }}>
              <div style={{ minWidth: 80 }}>
                <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 15, color: A.textH }}>{o.id}</div>
                <div style={{ fontFamily: F, fontSize: 11, color: A.textM, marginTop: 2 }}>{o.pay}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F, fontWeight: 600, fontSize: 13, color: A.textH, marginBottom: 3 }}>{o.items}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>{o.mode}</span>
                  {o.late && (
                    <div style={{ background: "#FFF0EE", borderRadius: 99, padding: "2px 8px" }}>
                      <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: A.danger }}>Atrasado</span>
                    </div>
                  )}
                </div>
              </div>
              <div style={{ textAlign: "center", minWidth: 60 }}>
                <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 18, color: o.late ? A.danger : A.textH }}>{o.elapsed}</div>
                <div style={{ fontFamily: F, fontSize: 10, color: A.textM }}>decorrido</div>
              </div>
              <div style={{ minWidth: 100, textAlign: "center" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: `${c.color}18`, borderRadius: 99, padding: "5px 12px" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.color }} />
                  <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: c.color }}>{c.label}</span>
                </div>
              </div>
              {c.btn && (
                <div onClick={() => advance(o.id)} style={{ background: A.primary, borderRadius: 8, padding: "9px 18px", cursor: "pointer", boxShadow: `0 3px 10px ${A.primary}44` }}>
                  <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#fff" }}>{c.btn} →</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Screen39Operacao() {
  return (
    <BrowserChrome activeNav="operacao">
      <OperacaoContent />
    </BrowserChrome>
  );
}
