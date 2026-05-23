"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

function StepHeader({ title, step }: { title: string; step: number }) {
  return (
    <div style={{ padding: "10px 20px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface, flexShrink: 0 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
        </div>
        <span style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary, flex: 1 }}>{title}</span>
        <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textMuted }}>{step}/7</span>
      </div>
      <div style={{ display: "flex", gap: 3 }}>
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 99, background: i < step ? C.acaiLight : C.border }} />
        ))}
      </div>
    </div>
  );
}

export default function Screen14Pagamento() {
  const [method, setMethod] = useState("pix");

  const methods = [
    { id: "pix", label: "PIX", sub: "Aprovação instantânea · recomendado", icon: "P", badge: "Recomendado", disabled: false },
    { id: "credit", label: "Cartão de crédito", sub: "Mastercard ···· 4242", icon: "C", badge: null, disabled: false },
    { id: "debit", label: "Cartão de débito", sub: "Adicionar novo cartão", icon: "D", badge: null, disabled: false },
    { id: "cashback", label: "Cashback", sub: "Saldo disponível: R$ 4,50", icon: "C", badge: null, disabled: false },
    { id: "voucher", label: "Vale-compras", sub: "Saldo disponível: R$ 0,00", icon: "V", badge: null, disabled: true },
    { id: "store", label: "Pagar na retirada", sub: "Dinheiro ou cartão na loja", icon: "L", badge: null, disabled: false },
  ];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <StepHeader title="Forma de pagamento" step={6} />

      <div style={{ position: "absolute", top: 130, bottom: 90, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 2 }}>Selecione o método</div>

        {methods.map(m => (
          <div key={m.id} onClick={() => !m.disabled && setMethod(m.id)} style={{ background: C.surface, borderRadius: 14, padding: "14px 16px", border: `2px solid ${method === m.id ? C.acaiLight : C.border}`, cursor: m.disabled ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: 14, opacity: m.disabled ? 0.45 : 1, boxShadow: method === m.id ? `0 0 0 3px ${C.purpleLight}` : "none" }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: method === m.id ? C.purpleLight : C.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: method === m.id ? C.acaiLight : C.textMuted }}>{m.icon}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 2 }}>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary }}>{m.label}</span>
                {m.badge && <div style={{ background: C.greenLight, borderRadius: 99, padding: "2px 7px" }}><span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: C.floresta }}>{m.badge}</span></div>}
              </div>
              <span style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>{m.sub}</span>
            </div>
            <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${method === m.id ? C.acaiLight : C.border}`, background: method === m.id ? C.acaiLight : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {method === m.id && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="3.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>}
            </div>
          </div>
        ))}

        <div style={{ background: C.surface, borderRadius: 14, padding: "14px 16px", border: `1px solid ${C.border}`, marginTop: 4 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontFamily: F, fontSize: 13, color: C.textSecond }}>Total a pagar</span>
            <span style={{ fontFamily: F, fontSize: 20, fontWeight: 800, color: C.textPrimary }}>R$ 46,80</span>
          </div>
          <span style={{ fontFamily: F, fontSize: 11, color: C.textMuted }}>Inclui taxa de entrega · desconto BEMVINDO5 aplicado</span>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: C.surface, borderTop: `1px solid ${C.border}`, padding: "12px 20px 30px" }}>
        <div style={{ background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(207,96,58,0.35)", cursor: "pointer" }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: "#F4E6C6" }}>Confirmar pagamento · R$ 46,80</span>
        </div>
      </div>
    </div>
  );
}
