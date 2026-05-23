"use client";
import { ReactNode } from "react";

export const F = "'Plus Jakarta Sans', system-ui, sans-serif";

export const A = {
  sidebar:     "#2B0D16",
  sidebarAct:  "#511927",
  sidebarText: "rgba(244,230,198,0.65)",
  sidebarActT: "#F4E6C6",
  topbar:      "#FFFFFF",
  bg:          "#F5F2EE",
  surface:     "#FFFFFF",
  border:      "#E8E0D8",
  primary:     "#CF603A",
  success:     "#69703D",
  danger:      "#C0392B",
  warning:     "#D4A017",
  textH:       "#2B0D16",
  textB:       "#5A3A30",
  textM:       "#9A8070",
  kpi1:        "#CF603A",
  kpi2:        "#511927",
  kpi3:        "#69703D",
  kpi4:        "#D4A017",
};

type NavId = "dashboard" | "lojas" | "cardapio" | "cupons" | "banners" | "operacao" | "relatorios";

const navItems: { id: NavId; label: string; icon: ReactNode }[] = [
  { id: "dashboard",  label: "Dashboard",  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 20 18 10"/><polyline points="12 20 12 4"/><polyline points="6 20 6 14"/></svg> },
  { id: "lojas",      label: "Lojas",      icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg> },
  { id: "cardapio",   label: "Cardápio",   icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg> },
  { id: "cupons",     label: "Cupons",     icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg> },
  { id: "banners",    label: "Banners",    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.83 0L6 21"/></svg> },
  { id: "operacao",   label: "Operação",   icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14Z"/></svg> },
  { id: "relatorios", label: "Relatórios", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg> },
];

export function Sidebar({ active }: { active: NavId }) {
  return (
    <div style={{ width: 240, height: 900, background: A.sidebar, display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 18, color: "#F4E6C6", letterSpacing: -0.3 }}>Jungle Berry</div>
        <div style={{ fontFamily: F, fontSize: 11, color: "rgba(244,230,198,0.4)", letterSpacing: 2, textTransform: "uppercase", marginTop: 2 }}>Admin Panel</div>
      </div>
      <nav style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map(item => {
          const isActive = item.id === active;
          return (
            <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, background: isActive ? A.sidebarAct : "transparent", cursor: "pointer" }}>
              <span style={{ color: isActive ? A.sidebarActT : A.sidebarText }}>{item.icon}</span>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: isActive ? 700 : 500, color: isActive ? A.sidebarActT : A.sidebarText }}>{item.label}</span>
              {isActive && <div style={{ marginLeft: "auto", width: 4, height: 4, borderRadius: "50%", background: "#CF603A" }} />}
            </div>
          );
        })}
      </nav>
      <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#912942", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 12, color: "#F4E6C6" }}>AD</span>
        </div>
        <div>
          <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: "rgba(244,230,198,0.9)" }}>Admin</div>
          <div style={{ fontFamily: F, fontSize: 10, color: "rgba(244,230,198,0.4)" }}>admin@jungleberry.com.br</div>
        </div>
      </div>
    </div>
  );
}

export function Topbar({ title, breadcrumb, action }: { title: string; breadcrumb?: string; action?: ReactNode }) {
  return (
    <div style={{ height: 64, background: A.topbar, borderBottom: `1px solid ${A.border}`, display: "flex", alignItems: "center", padding: "0 28px", gap: 16, flexShrink: 0 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 18, color: A.textH }}>{title}</div>
        {breadcrumb && <div style={{ fontFamily: F, fontSize: 12, color: A.textM, marginTop: 1 }}>{breadcrumb}</div>}
      </div>
      {action}
    </div>
  );
}

export function KPICard({ label, value, sub, color, delta, icon }: { label: string; value: string; sub?: string; color: string; delta?: string; icon: ReactNode }) {
  const up = delta?.startsWith("+");
  return (
    <div style={{ background: A.surface, borderRadius: 12, padding: "20px 22px", border: `1px solid ${A.border}`, flex: 1 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontFamily: F, fontSize: 13, color: A.textM, fontWeight: 500 }}>{label}</span>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
      </div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 28, color: A.textH, marginBottom: 6, letterSpacing: -0.5 }}>{value}</div>
      {(sub || delta) && (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {delta && <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: up ? A.success : A.danger }}>{delta}</span>}
          {sub && <span style={{ fontFamily: F, fontSize: 12, color: A.textM }}>{sub}</span>}
        </div>
      )}
    </div>
  );
}

export function Table({ headers, rows, style = {} }: { headers: string[]; rows: ReactNode[][]; style?: React.CSSProperties }) {
  return (
    <div style={{ overflow: "hidden", borderRadius: 10, border: `1px solid ${A.border}`, ...style }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: F }}>
        <thead>
          <tr style={{ background: "#F8F4F0" }}>
            {headers.map((h, i) => (
              <th key={i} style={{ padding: "11px 16px", textAlign: "left", fontFamily: F, fontSize: 11, fontWeight: 700, color: A.textM, textTransform: "uppercase", letterSpacing: 0.5, borderBottom: `1px solid ${A.border}`, whiteSpace: "nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} style={{ borderBottom: ri < rows.length - 1 ? `1px solid ${A.border}` : "none", background: ri % 2 === 1 ? "#FBF8F5" : A.surface }}>
              {row.map((cell, ci) => (
                <td key={ci} style={{ padding: "12px 16px", fontSize: 13, color: A.textB, verticalAlign: "middle" }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type BadgeColor = "green" | "red" | "amber" | "gray";
const badgeCfg: Record<BadgeColor, { bg: string; text: string }> = {
  green: { bg: "#E8EDD4", text: A.success },
  red:   { bg: "#FFF0EE", text: A.danger },
  amber: { bg: "#FFF8E0", text: "#8A6010" },
  gray:  { bg: "#F0EDE8", text: A.textM },
};

export function Badge({ label, color = "green" }: { label: string; color?: BadgeColor }) {
  const c = badgeCfg[color];
  return <span style={{ display: "inline-block", background: c.bg, color: c.text, borderRadius: 99, padding: "3px 10px", fontFamily: F, fontSize: 11, fontWeight: 700 }}>{label}</span>;
}

export function Toggle({ on, small = false }: { on: boolean; small?: boolean }) {
  const w = small ? 34 : 40, h = small ? 20 : 24;
  return (
    <div style={{ width: w, height: h, borderRadius: 99, background: on ? A.success : A.border, position: "relative", cursor: "pointer", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 3, left: on ? w - h + 3 : 3, width: h - 6, height: h - 6, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
    </div>
  );
}

type BtnVariant = "primary" | "ghost" | "danger" | "outline";
const btnStyles: Record<BtnVariant, { bg: string; text: string; border?: string }> = {
  primary: { bg: A.primary, text: "#fff" },
  ghost:   { bg: "transparent", text: A.primary, border: `1.5px solid ${A.primary}` },
  danger:  { bg: "transparent", text: A.danger, border: `1.5px solid ${A.danger}` },
  outline: { bg: "transparent", text: A.textB, border: `1.5px solid ${A.border}` },
};

export function Btn({ label, variant = "primary", small = false }: { label: string; variant?: BtnVariant; small?: boolean }) {
  const s = btnStyles[variant];
  return (
    <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: small ? "6px 12px" : "9px 18px", borderRadius: 8, background: s.bg, border: s.border ?? "none", cursor: "pointer", fontFamily: F, fontSize: small ? 12 : 13, fontWeight: 700, color: s.text, whiteSpace: "nowrap" }}>
      {label}
    </div>
  );
}

export function BrowserChrome({ activeNav, children }: { activeNav: NavId; children: ReactNode }) {
  return (
    <div style={{ width: 792, borderRadius: 10, overflow: "hidden", boxShadow: "0 0 0 1px rgba(255,255,255,0.08), 0 40px 80px rgba(0,0,0,0.7)" }}>
      <div style={{ height: 38, background: "#2A2A2A", display: "flex", alignItems: "center", padding: "0 14px", gap: 8 }}>
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FFBD2E" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28C840" }} />
        <div style={{ flex: 1, margin: "0 12px", height: 22, background: "rgba(255,255,255,0.08)", borderRadius: 4, display: "flex", alignItems: "center", padding: "0 10px" }}>
          <span style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(255,255,255,0.45)" }}>admin.jungleberry.com.br/{activeNav}</span>
        </div>
      </div>
      <div style={{ width: 792, height: 495, overflow: "hidden", position: "relative" }}>
        <div style={{ width: 1440, height: 900, transform: "scale(0.55)", transformOrigin: "top left", position: "absolute", top: 0, left: 0, display: "flex", overflow: "hidden" }}>
          <Sidebar active={activeNav} />
          {children}
        </div>
      </div>
    </div>
  );
}
