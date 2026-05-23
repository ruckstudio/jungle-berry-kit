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

export default function Screen10Endereco() {
  const [selected, setSelected] = useState(0);
  const [addNew, setAddNew] = useState(false);
  const [cepDone, setCepDone] = useState(false);

  const addresses = [
    { label: "Casa", street: "Av. Paulista, 1578", detail: "Ap. 42 · Bela Vista · São Paulo · SP", default: true },
    { label: "Trabalho", street: "Rua Oscar Freire, 900", detail: "Sala 3 · Jardins · São Paulo · SP", default: false },
  ];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />
      <StepHeader title="Endereço de entrega" step={3} />

      <div style={{ position: "absolute", top: 130, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 32px", display: "flex", flexDirection: "column", gap: 10 }}>
        {!addNew && (
          <>
            <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 }}>Endereços salvos</div>
            {addresses.map((a, i) => (
              <div key={i} onClick={() => setSelected(i)} style={{ background: C.surface, borderRadius: 16, padding: "16px", border: `2px solid ${selected === i ? C.acaiLight : C.border}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 14, boxShadow: selected === i ? `0 0 0 3px ${C.purpleLight}` : "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: selected === i ? C.purpleLight : C.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={selected === i ? C.acaiLight : C.textMuted} strokeWidth="1.8" strokeLinecap="round">
                    {a.label === "Casa" ? <><path d="M5 12H3l9-9 9 9h-2" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" /></> : <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></>}
                  </svg>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                    <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary }}>{a.label}</span>
                    {a.default && <div style={{ background: C.greenLight, borderRadius: 99, padding: "1px 7px" }}><span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: C.floresta }}>Padrão</span></div>}
                  </div>
                  <div style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textPrimary }}>{a.street}</div>
                  <div style={{ fontFamily: F, fontSize: 11, color: C.textSecond, marginTop: 1 }}>{a.detail}</div>
                </div>
                <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${selected === i ? C.acaiLight : C.border}`, background: selected === i ? C.acaiLight : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {selected === i && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="3.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>}
                </div>
              </div>
            ))}

            <div onClick={() => setAddNew(true)} style={{ background: "transparent", borderRadius: 16, padding: "16px", border: `1.5px dashed ${C.border}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: C.surface, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              </div>
              <span style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: C.textSecond }}>Adicionar novo endereço</span>
            </div>

            <div style={{ flex: 1 }} />
            <div style={{ background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 14, padding: 16, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 20px rgba(207,96,58,0.35)", cursor: "pointer" }}>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: "#F4E6C6" }}>Usar este endereço</span>
            </div>
          </>
        )}

        {addNew && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <div onClick={() => setAddNew(false)} style={{ width: 32, height: 32, borderRadius: 9, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2.2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
              </div>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary }}>Novo endereço</span>
            </div>

            <div>
              <label style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textSecond, display: "block", marginBottom: 5 }}>CEP</label>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ flex: 1, background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px" }}>
                  <input defaultValue={cepDone ? "01310-100" : ""} placeholder="00000-000" style={{ width: "100%", border: "none", outline: "none", fontFamily: F, fontSize: 15, color: C.textPrimary, background: "transparent" }} />
                </div>
                <div onClick={() => setCepDone(true)} style={{ background: C.acaiMedium, borderRadius: 12, padding: "13px 18px", display: "flex", alignItems: "center", cursor: "pointer" }}>
                  <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "#F4E6C6", whiteSpace: "nowrap" }}>Buscar</span>
                </div>
              </div>
            </div>

            {cepDone && (
              <>
                {[["Rua", "Av. Paulista", ""], ["Número", "1578", ""], ["Complemento", "Ap. 42", "Opcional"], ["Bairro", "Bela Vista", ""], ["Cidade", "São Paulo", ""], ["Estado", "SP", ""]].map(([label, val, hint], i) => (
                  <div key={i}>
                    <label style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textSecond, display: "block", marginBottom: 5 }}>{label} {hint && <span style={{ color: C.textMuted, fontWeight: 400 }}>({hint})</span>}</label>
                    <div style={{ background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px" }}>
                      <input defaultValue={val} style={{ width: "100%", border: "none", outline: "none", fontFamily: F, fontSize: 15, color: C.textPrimary, background: "transparent" }} />
                    </div>
                  </div>
                ))}
                <div style={{ background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 14, padding: 16, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 20px rgba(207,96,58,0.35)", cursor: "pointer" }}>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: "#F4E6C6" }}>Salvar e usar este endereço</span>
                </div>
              </>
            )}
          </>
        )}
        <div style={{ height: 12 }} />
      </div>
    </div>
  );
}
