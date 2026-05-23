"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const subjects = ["Meu pedido", "Cupom", "Minha conta", "Outro assunto"];

export default function Screen30FaleConosco() {
  const [subject, setSubject] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Fale conosco</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>Tempo médio de resposta: 2h</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 32px", display: "flex", flexDirection: "column", gap: 14 }}>

        <div style={{ background: "#25D366", borderRadius: 16, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: "#fff" }}>Falar pelo WhatsApp</div>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(255,255,255,0.8)" }}>Atendimento direto, sem fila</div>
          </div>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, height: 1, background: C.border }} />
          <span style={{ fontFamily: F, fontSize: 12, color: C.textMuted }}>ou envie uma mensagem</span>
          <div style={{ flex: 1, height: 1, background: C.border }} />
        </div>

        <div>
          <div style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textSecond, marginBottom: 10 }}>Assunto</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {subjects.map((s, i) => (
              <div key={i} onClick={() => setSubject(i)} style={{ borderRadius: 99, padding: "8px 16px", background: subject === i ? C.acaiMedium : C.surface, border: `1.5px solid ${subject === i ? C.acaiMedium : C.border}`, cursor: "pointer" }}>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: subject === i ? "#F4E6C6" : C.textSecond }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {subject === 0 && (
          <div style={{ background: C.purpleLight, borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, border: "1px solid rgba(145,41,66,0.15)" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <span style={{ fontFamily: F, fontSize: 12, color: C.acaiMedium }}>Último pedido #4892 pré-selecionado para contexto</span>
          </div>
        )}

        <div>
          <div style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textSecond, marginBottom: 8 }}>Mensagem</div>
          <div style={{ background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: "14px" }}>
            <textarea placeholder="Descreva sua dúvida ou problema em detalhes..." rows={5} style={{ width: "100%", border: "none", outline: "none", fontFamily: F, fontSize: 14, color: C.textPrimary, background: "transparent", resize: "none", lineHeight: 1.6 }} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ background: C.surface, border: `1.5px dashed ${C.border}`, borderRadius: 12, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="1.8" strokeLinecap="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textSecond }}>Anexar foto</span>
          </div>
          <span style={{ fontFamily: F, fontSize: 12, color: C.textMuted }}>opcional · até 5 MB</span>
        </div>

        <div
          onClick={() => { setSent(true); setTimeout(() => setSent(false), 2000); }}
          style={{ background: sent ? "linear-gradient(145deg, #69703D, #4A5020)" : "linear-gradient(145deg, #D97050, #CF603A)", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: sent ? "0 8px 24px rgba(105,112,61,0.35)" : "0 8px 24px rgba(207,96,58,0.35)", cursor: "pointer" }}
        >
          {sent && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>}
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 15, color: "#F4E6C6" }}>{sent ? "Mensagem enviada!" : "Enviar mensagem"}</span>
        </div>

        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
