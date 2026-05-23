"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { Field, CTABtn, BackBtn } from "@/components/ui/ScreenPrimitives";

export default function Screen04Cadastro() {
  const [cepDone, setCepDone] = useState(false);
  const [terms, setTerms] = useState(true);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.surface, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <div style={{ position: "absolute", top: 42, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "20px 28px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <BackBtn />
          <div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.textPrimary }}>Criar conta</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textMuted, marginTop: 1 }}>Preencha seus dados abaixo</div>
          </div>
        </div>

        <Field label="Nome completo" placeholder="João da Silva" />
        <Field label="CPF" placeholder="000.000.000-00" />
        <Field label="Telefone" placeholder="(11) 99999-9999" />
        <Field label="E-mail" type="email" placeholder="seu@email.com" />
        <Field label="Senha" type="password" placeholder="Mínimo 8 caracteres" />
        <Field label="Confirmar senha" type="password" placeholder="Repita a senha" />

        {/* CEP row */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textSecond, display: "block", marginBottom: 5 }}>CEP</label>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1, background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px" }}>
              <input defaultValue={cepDone ? "01310-100" : ""} placeholder="00000-000" style={{ width: "100%", border: "none", outline: "none", fontFamily: F, fontSize: 15, color: C.textPrimary, background: "transparent" }} />
            </div>
            <div onClick={() => setCepDone(true)} style={{ background: C.acaiMedium, borderRadius: 12, padding: "13px 18px", display: "flex", alignItems: "center", cursor: "pointer" }}>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#F4E6C6", whiteSpace: "nowrap" }}>Buscar</span>
            </div>
          </div>
        </div>

        {cepDone && (
          <div style={{ background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px", marginBottom: 14 }}>
            <div style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: C.textPrimary }}>Av. Paulista, 1578</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 3 }}>Bela Vista · São Paulo · SP</div>
            <div style={{ fontFamily: F, fontSize: 11, color: C.textMuted, marginTop: 2 }}>Complemento (opcional)</div>
          </div>
        )}

        <div onClick={() => setTerms(v => !v)} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 22, cursor: "pointer" }}>
          <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${terms ? C.acaiLight : C.border}`, background: terms ? C.acaiLight : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2, transition: "all 0.15s" }}>
            {terms && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="3" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>}
          </div>
          <span style={{ fontFamily: F, fontSize: 13, color: C.textSecond, lineHeight: 1.5 }}>
            Aceito os <span style={{ color: C.acaiLight, fontWeight: 700 }}>Termos de Uso</span> e a <span style={{ color: C.acaiLight, fontWeight: 700 }}>Política de Privacidade</span>
          </span>
        </div>

        <CTABtn label="Criar conta" />
        <div style={{ height: 30 }} />
      </div>
    </div>
  );
}
