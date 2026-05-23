"use client";
import { useState, useEffect } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

export default function Screen17PIX() {
  const [copied, setCopied] = useState(false);
  const [seconds, setSeconds] = useState(895);
  useEffect(() => { const t = setInterval(() => setSeconds(s => s > 0 ? s - 1 : 0), 1000); return () => clearInterval(t); }, []);

  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  const copy = () => { setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <StatusBar />
      <div style={{ padding: "10px 20px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Pagamento PIX</div>
          <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond }}>Pedido #4892 · R$ 46,80</div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 20px 32px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ width: "100%", background: C.surface, borderRadius: 14, padding: "12px 16px", border: `1.5px solid ${seconds > 0 ? C.floresta : C.terra}`, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: seconds > 0 ? C.floresta : C.terra }} />
          <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: seconds > 0 ? C.floresta : C.terra }}>
            {seconds > 0 ? "Aguardando pagamento..." : "QR Code expirado"}
          </span>
          <div style={{ flex: 1 }} />
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: C.textPrimary, fontVariantNumeric: "tabular-nums" }}>{min}:{sec}</span>
        </div>

        <div style={{ background: C.surface, borderRadius: 20, padding: 20, border: `1px solid ${C.border}`, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ width: 200, height: 200, background: "repeating-conic-gradient(#000 0% 25%, #fff 0% 50%)", backgroundSize: "20px 20px", borderRadius: 8, opacity: seconds > 0 ? 1 : 0.3 }} />
          <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, textAlign: "center" }}>Escaneie com o app do seu banco ou carteira digital</div>
        </div>

        <div style={{ width: "100%", background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden" }}>
          <div style={{ padding: "10px 14px", borderBottom: `1px solid ${C.border}` }}>
            <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.textSecond, marginBottom: 4 }}>PIX Copia e Cola</div>
            <div style={{ fontFamily: "monospace", fontSize: 10, color: C.textPrimary, wordBreak: "break-all", lineHeight: 1.5 }}>00020126580014BR.GOV.BCB.PIX0136a7d1b52a-4c88...</div>
          </div>
          <div onClick={copy} style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer", background: copied ? C.greenLight : C.surface }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={copied ? C.floresta : C.textSecond} strokeWidth="1.8" strokeLinecap="round">
              {copied ? <path d="M20 6L9 17l-5-5" /> : <><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>}
            </svg>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: copied ? C.floresta : C.textSecond }}>{copied ? "Copiado!" : "Copiar código"}</span>
          </div>
        </div>

        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
          {[["Abra seu banco ou carteira", "App, internet banking ou carteira digital"], ["Escolha pagar via PIX", "QR Code ou copia e cola"], ["Confirme o valor", "R$ 46,80 para Jungle Berry"], ["Confirmação automática", "Pedido iniciado em segundos"]].map(([t, s], i) => (
            <div key={i} style={{ display: "flex", gap: 12 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: C.purpleLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                <span style={{ fontFamily: F, fontSize: 11, fontWeight: 800, color: C.acaiLight }}>{i + 1}</span>
              </div>
              <div>
                <div style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: C.textPrimary }}>{t}</div>
                <div style={{ fontFamily: F, fontSize: 11, color: C.textSecond }}>{s}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: "14px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: C.textSecond }}>Escolher outro método de pagamento</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.terra, cursor: "pointer" }}>Cancelar pedido</span>
          </div>
        </div>
      </div>
    </div>
  );
}
