"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { Field, CTABtn } from "@/components/ui/ScreenPrimitives";

export default function Screen05RecuperarSenha() {
  const [step, setStep] = useState(1);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.surface, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <div style={{ position: "absolute", top: 42, bottom: 0, left: 0, right: 0, padding: "20px 28px 40px", overflowY: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
          <div onClick={() => step === 2 && setStep(1)} style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: C.textPrimary }}>Recuperar senha</div>
            <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
              {[1, 2].map(i => (
                <div key={i} style={{ height: 3, borderRadius: 99, width: i === step ? 20 : 10, background: i === step ? C.acaiLight : C.border, transition: "all 0.3s" }} />
              ))}
            </div>
          </div>
        </div>

        {step === 1 ? (
          <>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: C.purpleLight, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="1.6" strokeLinecap="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.textPrimary, marginBottom: 8 }}>Qual é o seu e-mail?</div>
            <div style={{ fontFamily: F, fontSize: 14, color: C.textSecond, marginBottom: 28, lineHeight: 1.55 }}>Enviaremos um link seguro para você redefinir sua senha.</div>
            <Field label="E-mail cadastrado" type="email" placeholder="seu@email.com" />
            <div style={{ height: 8 }} />
            <CTABtn label="Enviar link de recuperação" onClick={() => setStep(2)} style={{ marginBottom: 16 }} />
          </>
        ) : (
          <>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: C.greenLight, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={C.floresta} strokeWidth="1.6" strokeLinecap="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.textPrimary, marginBottom: 8 }}>Nova senha</div>
            <div style={{ fontFamily: F, fontSize: 14, color: C.textSecond, marginBottom: 28, lineHeight: 1.55 }}>Crie uma senha forte com pelo menos 8 caracteres.</div>
            <Field label="Nova senha" type="password" placeholder="Mínimo 8 caracteres" />
            <Field label="Confirmar nova senha" type="password" placeholder="Repita a nova senha" />
            <div style={{ height: 8 }} />
            <CTABtn label="Redefinir senha" variant="dark" style={{ marginBottom: 16 }} />
          </>
        )}

        <div style={{ textAlign: "center" }}>
          <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.acaiLight, cursor: "pointer" }}>Voltar ao login</span>
        </div>
      </div>
    </div>
  );
}
