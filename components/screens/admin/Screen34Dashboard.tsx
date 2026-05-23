"use client";
import { A, F, BrowserChrome, Topbar, KPICard, Table, Badge, Btn } from "./AdminPrimitives";

const hourlyData = [2, 5, 12, 18, 22, 28, 35, 30, 25, 32, 40, 45, 38, 28, 20, 12, 6];
const hours = ["06h","07h","08h","09h","10h","11h","12h","13h","14h","15h","16h","17h","18h","19h","20h","21h","22h"];
const maxVal = Math.max(...hourlyData);

function DashboardContent() {
  const liveOrders = [
    ["Pinheiros",   <Badge label="Aberta" color="green" />, "4", "3", "1", "R$ 1.240,50", <Btn label="Ver" variant="outline" small />],
    ["Jardins",     <Badge label="Aberta" color="green" />, "2", "3", "0", "R$ 890,00",   <Btn label="Ver" variant="outline" small />],
    ["V. Madalena", <Badge label="Aberta" color="green" />, "6", "1", "2", "R$ 1.640,80", <Btn label="Ver" variant="outline" small />],
    ["Moema",       <Badge label="Fechada" color="gray" />, "0", "0", "0", "—",           <Btn label="Ver" variant="outline" small />],
  ];

  const alerts = [
    { color: A.danger,  text: "Jungle Berry Jardins: estoque de granola baixo" },
    { color: A.warning, text: "Pedido #4903 (Pinheiros) aguardando confirmação há 4 min" },
    { color: A.success, text: "Campanha \"2x Pontos\" ativa · 142 pedidos elegíveis hoje" },
  ];

  return (
    <div style={{ flex: 1, height: 900, display: "flex", flexDirection: "column", background: A.bg, overflow: "hidden" }}>
      <Topbar title="Dashboard Operacional" breadcrumb="Visão em tempo real · 22 maio 2025 · 09:41" action={
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: A.success }} />
          <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: A.success }}>Ao vivo</span>
        </div>
      } />

      <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px", display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", gap: 16 }}>
          <KPICard label="Pedidos hoje"   value="142"      sub="vs. ontem"      delta="+18%" color={A.kpi1} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={A.kpi1} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>} />
          <KPICard label="Faturamento"    value="R$ 5.840" sub="vs. ontem"      delta="+12%" color={A.kpi2} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={A.kpi2} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>} />
          <KPICard label="Ticket médio"   value="R$ 41,10" sub="meta R$ 38"     delta="+8%"  color={A.kpi3} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={A.kpi3} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>} />
          <KPICard label="Novos clientes" value="23"       sub="cadastros hoje" delta="+5"   color={A.kpi4} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={A.kpi4} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>} />
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1.5 }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH, marginBottom: 12 }}>Pedidos em andamento por loja</div>
            <Table headers={["Loja", "Status", "Recebidos", "Em preparo", "Prontos", "Faturamento", ""]} rows={liveOrders} />
          </div>
          <div style={{ width: 280, flexShrink: 0 }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH, marginBottom: 12 }}>Alertas operacionais</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {alerts.map((a, i) => (
                <div key={i} style={{ background: A.surface, borderRadius: 10, padding: "12px 14px", border: `1px solid ${A.border}`, display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, marginTop: 3, flexShrink: 0 }} />
                  <span style={{ fontFamily: F, fontSize: 12, color: A.textB, lineHeight: 1.5 }}>{a.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background: A.surface, borderRadius: 12, padding: "20px 24px", border: `1px solid ${A.border}` }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH, marginBottom: 16 }}>Volume de pedidos por hora (hoje)</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 120 }}>
            {hourlyData.map((val, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", height: (val / maxVal) * 100, background: val === maxVal ? A.primary : `${A.primary}55`, borderRadius: "4px 4px 0 0", minHeight: 4 }} />
                <span style={{ fontFamily: F, fontSize: 9, color: A.textM, whiteSpace: "nowrap" }}>{hours[i]}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: A.primary }} />
              <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>Pico: 17h (45 pedidos)</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: `${A.primary}55` }} />
              <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>Total acumulado: 368 pedidos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Screen34Dashboard() {
  return (
    <BrowserChrome activeNav="dashboard">
      <DashboardContent />
    </BrowserChrome>
  );
}
