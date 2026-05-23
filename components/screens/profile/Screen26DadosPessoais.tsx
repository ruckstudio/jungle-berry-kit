"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

export default function Screen26DadosPessoais() {
  const [saved, setSaved] = useState(false);

  const logins = [
    { label: "Apple", connected: true },
    { label: "Google", connected: false },
  ];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </div>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Dados pessoais</div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 40px" }}>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24, gap: 10 }}>
          <div style={{ position: "relative" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(145deg, #912942, #6B1A30)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: F, fontWeight: 800, fontSize: 28, color: "#F4E6C6" }}>JS</span>
            </div>
            <div style={{ position: "absolute", bottom: 0, right: 0, width: 28, height: 28, borderRadius: "50%", background: C.terra, border: `2px solid ${C.bg}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            </div>
          </div>
          <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.acaiLight, cursor: "pointer" }}>Alterar foto</span>
        </div>

        <div style={{ background: C.surface, borderRadius: 16, padding: "16px", border: `1px solid ${C.border}`, marginBottom: 14 }}>
          <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 14 }}>Informações pessoais</div>
          {[
            { label: "Nome completo", value: "João da Silva", editable: true, type: "text" },
            { label: "E-mail", value: "joao@email.com", editable: true, type: "email" },
            { label: "Telefone", value: "(11) 99999-4242", editable: true, type: "text" },
            { label: "CPF", value: "123.456.789-00", editable: false, type: "text" },
          ].map((f, i) => (
            <div key={i} style={{ marginBottom: i < 3 ? 14 : 0 }}>
              <label style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textSecond, display: "block", marginBottom: 5 }}>{f.label}</label>
              <div style={{ background: f.editable ? C.surface : C.bg, border: `1.5px solid ${f.editable ? C.border : "transparent"}`, borderRadius: 12, padding: "13px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <input defaultValue={f.value} type={f.type} readOnly={!f.editable} style={{ flex: 1, border: "none", outline: "none", fontFamily: F, fontSize: 15, color: f.editable ? C.textPrimary : C.textMuted, background: "transparent" }} />
                {!f.editable && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: C.surface, borderRadius: 16, padding: "16px", border: `1px solid ${C.border}`, marginBottom: 14 }}>
          <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 14 }}>Logins vinculados</div>
          {logins.map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: i < 1 ? 14 : 0, marginBottom: i < 1 ? 14 : 0, borderBottom: i < 1 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: C.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {l.label === "Apple"
                  ? <svg width="18" height="20" viewBox="0 0 17 20" fill={C.textPrimary}><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>
                  : <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                }
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F, fontWeight: 600, fontSize: 14, color: C.textPrimary }}>{l.label}</div>
                <div style={{ fontFamily: F, fontSize: 12, color: l.connected ? C.floresta : C.textMuted }}>{l.connected ? "Conectado" : "Não conectado"}</div>
              </div>
              <div style={{ background: l.connected ? "#FFF0EE" : C.purpleLight, borderRadius: 99, padding: "5px 12px", cursor: "pointer" }}>
                <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: l.connected ? C.terra : C.acaiLight }}>{l.connected ? "Desvincular" : "Vincular"}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: C.surface, borderRadius: 16, padding: "14px 16px", border: `1px solid ${C.border}`, marginBottom: 20, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: C.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <span style={{ flex: 1, fontFamily: F, fontWeight: 600, fontSize: 15, color: C.textPrimary }}>Alterar senha</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
        </div>

        <div
          onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          style={{ background: saved ? "linear-gradient(145deg, #69703D, #4A5020)" : "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: saved ? "0 8px 24px rgba(105,112,61,0.35)" : "0 8px 24px rgba(207,96,58,0.35)", cursor: "pointer" }}
        >
          {saved && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>}
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 15, color: "#F4E6C6" }}>{saved ? "Alterações salvas!" : "Salvar alterações"}</span>
        </div>
      </div>
    </div>
  );
}
