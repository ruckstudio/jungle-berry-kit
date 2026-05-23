"use client";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { TabBar } from "@/components/ui/ScreenPrimitives";

const menuGroups = [
  {
    items: [
      { label: "Dados pessoais", sub: "Nome, e-mail, telefone", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
      { label: "Endereços", sub: "2 endereços salvos", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> },
      { label: "Meus pedidos", sub: "8 pedidos realizados", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> },
    ],
  },
  {
    items: [
      { label: "Notificações", sub: "Gerenciar alertas", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg> },
      { label: "Fale conosco", sub: "Suporte e dúvidas", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
      { label: "FAQ / Termos", sub: "Ajuda e políticas", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5"/></svg> },
    ],
  },
];

export default function Screen25Perfil() {
  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <div style={{ position: "absolute", top: 42, bottom: 83, left: 0, right: 0, overflowY: "auto" }}>

        <div style={{ background: "linear-gradient(160deg, #2B0D16 0%, #511927 100%)", padding: "24px 20px 28px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative", zIndex: 1 }}>
            <div style={{ position: "relative" }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(145deg, #912942, #6B1A30)", border: "3px solid rgba(244,230,198,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 24, color: "#F4E6C6" }}>JS</span>
              </div>
              <div style={{ position: "absolute", bottom: 0, right: 0, width: 24, height: 24, borderRadius: "50%", background: C.terra, border: "2px solid #511927", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: "#F4E6C6", marginBottom: 3 }}>João Silva</div>
              <div style={{ fontFamily: F, fontSize: 13, color: "rgba(244,230,198,0.65)", marginBottom: 6 }}>joao@email.com</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.12)", borderRadius: 99, padding: "4px 10px" }}>
                  <div style={{ width: 14, height: 14, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #B0B3BEdd, #9B9EA8)" }} />
                  <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "#F4E6C6" }}>Silver</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.12)", borderRadius: 99, padding: "4px 10px" }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                  <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "#F4E6C6" }}>1.240 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: "16px 20px 0", display: "flex", flexDirection: "column", gap: 12 }}>
          {menuGroups.map((group, gi) => (
            <div key={gi} style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden" }}>
              {group.items.map((item, ii) => (
                <div key={ii} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderBottom: ii < group.items.length - 1 ? `1px solid ${C.border}` : "none", cursor: "pointer" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", color: C.acaiLight, flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: F, fontWeight: 600, fontSize: 15, color: C.textPrimary }}>{item.label}</div>
                    <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>{item.sub}</div>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ padding: "16px 20px 24px" }}>
          <div style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "14px", cursor: "pointer", gap: 8 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.terra} strokeWidth="1.8" strokeLinecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              <span style={{ fontFamily: F, fontSize: 15, fontWeight: 700, color: C.terra }}>Sair da conta</span>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 12 }}>
            <span style={{ fontFamily: F, fontSize: 11, color: C.textMuted }}>Jungle Berry v2.4.1 · Made in Brazil</span>
          </div>
        </div>
      </div>
      <TabBar activeTab="profile" />
    </div>
  );
}
