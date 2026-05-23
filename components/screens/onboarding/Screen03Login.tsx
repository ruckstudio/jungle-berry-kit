"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { Field, CTABtn, LogoMark } from "@/components/ui/ScreenPrimitives";

export default function Screen03Login() {
  const [showPwd, setShowPwd] = useState(false);

  const EyeIcon = () => (
    <div onClick={() => setShowPwd(v => !v)} style={{ cursor: "pointer", color: C.textMuted, marginLeft: 8, flexShrink: 0 }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        {showPwd
          ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
          : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>}
      </svg>
    </div>
  );

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.surface, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <div style={{ position: "absolute", top: 42, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "28px 28px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 36 }}>
          <LogoMark size={26} color={C.acaiDark} />
        </div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 26, color: C.textPrimary, marginBottom: 6 }}>Bem-vindo de volta</div>
        <div style={{ fontFamily: F, fontSize: 14, color: C.textSecond, marginBottom: 28 }}>Entre na sua conta para continuar</div>

        <Field label="E-mail" type="email" placeholder="seu@email.com" />
        <Field label="Senha" type={showPwd ? "text" : "password"} placeholder="••••••••" suffix={<EyeIcon />} />

        <div style={{ textAlign: "right", marginBottom: 22 }}>
          <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.acaiLight, cursor: "pointer" }}>Esqueci minha senha</span>
        </div>

        <CTABtn label="Entrar" style={{ marginBottom: 24 }} />

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <div style={{ flex: 1, height: 1, background: C.border }} />
          <span style={{ fontFamily: F, fontSize: 12, color: C.textMuted, whiteSpace: "nowrap" }}>ou continue com</span>
          <div style={{ flex: 1, height: 1, background: C.border }} />
        </div>

        {/* Apple */}
        <div style={{ background: "#000", borderRadius: 14, padding: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", marginBottom: 10 }}>
          <svg width="17" height="20" viewBox="0 0 17 20" fill="#fff">
            <path d="M14.044 10.536c-.015-2.143 1.747-3.178 1.827-3.228-1-1.459-2.55-1.659-3.1-1.679-1.314-.134-2.572.774-3.239.774-.666 0-1.686-.757-2.78-.737-1.42.02-2.737.828-3.467 2.097-1.487 2.576-.38 6.386 1.06 8.474.706 1.017 1.543 2.155 2.638 2.115 1.063-.042 1.461-.678 2.746-.678 1.284 0 1.65.678 2.764.655 1.143-.02 1.868-1.036 2.565-2.058.808-1.175 1.142-2.315 1.162-2.373-.024-.012-2.23-.857-2.176-3.362zM11.147 3.796c.588-.712.985-1.697.876-2.682-.847.035-1.877.561-2.484 1.27-.545.63-1.02 1.635-.892 2.6.94.072 1.9-.48 2.5-1.188z"/>
          </svg>
          <span style={{ fontFamily: F, fontWeight: 600, fontSize: 14, color: "#fff" }}>Sign in with Apple</span>
        </div>

        {/* Google */}
        <div style={{ background: "#fff", border: `1.5px solid ${C.border}`, borderRadius: 14, padding: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", marginBottom: 28 }}>
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span style={{ fontFamily: F, fontWeight: 600, fontSize: 14, color: "#3c4043" }}>Entrar com Google</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
          <span style={{ fontFamily: F, fontSize: 14, color: C.textSecond }}>Não tem conta?</span>
          <span style={{ fontFamily: F, fontSize: 14, fontWeight: 700, color: C.acaiLight, cursor: "pointer" }}>Criar conta</span>
        </div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
