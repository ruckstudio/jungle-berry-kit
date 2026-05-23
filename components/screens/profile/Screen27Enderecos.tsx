"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const addresses = [
  { label: "Casa", icon: "home", street: "Av. Paulista, 1578", detail: "Ap. 42 · Bela Vista · São Paulo · SP 01310-100" },
  { label: "Trabalho", icon: "work", street: "Rua Oscar Freire, 900", detail: "Sala 3 · Jardins · São Paulo · SP 01426-001" },
];

function HomeIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12H3l9-9 9 9h-2"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/></svg>;
}
function WorkIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>;
}

export default function Screen27Enderecos() {
  const [addNew, setAddNew] = useState(false);
  const [cepDone, setCepDone] = useState(false);
  const [defaultAddr, setDefaultAddr] = useState(0);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Endereços</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>{addresses.length} endereços salvos</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 32px", display: "flex", flexDirection: "column", gap: 10 }}>
        {!addNew ? (
          <>
            {addresses.map((a, i) => (
              <div key={i} style={{ background: C.surface, borderRadius: 16, border: `1px solid ${defaultAddr === i ? C.acaiLight : C.border}`, overflow: "hidden", boxShadow: defaultAddr === i ? `0 0 0 3px ${C.purpleLight}` : "none" }}>
                <div style={{ padding: "14px 16px", display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: defaultAddr === i ? C.purpleLight : C.bg, display: "flex", alignItems: "center", justifyContent: "center", color: defaultAddr === i ? C.acaiLight : C.textMuted, flexShrink: 0 }}>
                    {a.icon === "home" ? <HomeIcon /> : <WorkIcon />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                      <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary }}>{a.label}</span>
                      {defaultAddr === i && <div style={{ background: C.greenLight, borderRadius: 99, padding: "2px 7px" }}><span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: C.floresta }}>Padrão</span></div>}
                    </div>
                    <div style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textPrimary, marginBottom: 2 }}>{a.street}</div>
                    <div style={{ fontFamily: F, fontSize: 11, color: C.textSecond }}>{a.detail}</div>
                  </div>
                </div>
                <div style={{ borderTop: `1px solid ${C.border}`, display: "flex" }}>
                  {defaultAddr !== i && (
                    <div onClick={() => setDefaultAddr(i)} style={{ flex: 1, padding: "10px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRight: `1px solid ${C.border}` }}>
                      <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.acaiLight }}>Definir padrão</span>
                    </div>
                  )}
                  <div style={{ flex: 1, padding: "10px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRight: `1px solid ${C.border}` }}>
                    <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textSecond }}>Editar</span>
                  </div>
                  <div style={{ flex: 1, padding: "10px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.terra }}>Excluir</span>
                  </div>
                </div>
              </div>
            ))}

            <div onClick={() => setAddNew(true)} style={{ background: "transparent", borderRadius: 16, padding: "16px", border: `1.5px dashed ${C.border}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: C.surface, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
              </div>
              <span style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: C.textSecond }}>+ Adicionar endereço</span>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <div onClick={() => { setAddNew(false); setCepDone(false); }} style={{ width: 32, height: 32, borderRadius: 9, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2.2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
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
                {[["Rua", "Av. Paulista"], ["Número", ""], ["Complemento", ""], ["Bairro", "Bela Vista"], ["Cidade", "São Paulo"], ["Estado", "SP"]].map(([label, val], i) => (
                  <div key={i}>
                    <label style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textSecond, display: "block", marginBottom: 5 }}>{label}</label>
                    <div style={{ background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px", marginBottom: 10 }}>
                      <input defaultValue={val} placeholder={label} style={{ width: "100%", border: "none", outline: "none", fontFamily: F, fontSize: 15, color: C.textPrimary, background: "transparent" }} />
                    </div>
                  </div>
                ))}
                <div style={{ background: "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "15px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 20px rgba(207,96,58,0.35)", cursor: "pointer" }}>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: "#F4E6C6" }}>Salvar endereço</span>
                </div>
              </>
            )}
          </>
        )}
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
