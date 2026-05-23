"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

type PrefsKey = "pedido" | "ofertas" | "clube" | "indicacoes";

const groups = [
  {
    title: "Pedidos",
    items: [
      { key: "pedido" as PrefsKey, label: "Status do pedido", sub: "Notificação em cada atualização — Recebido, Em preparo, Pronto" },
    ],
  },
  {
    title: "Ofertas & Clube",
    items: [
      { key: "ofertas" as PrefsKey, label: "Ofertas e cupons", sub: "Promoções, cupons exclusivos e campanhas da semana" },
      { key: "clube" as PrefsKey, label: "Novidades do Clube", sub: "Atualizações de nível, conquistas e cashback" },
      { key: "indicacoes" as PrefsKey, label: "Indicações e bônus", sub: "Bônus por indicar amigos e recompensas especiais" },
    ],
  },
];

function Toggle({ on, onPress }: { on: boolean; onPress: () => void }) {
  return (
    <div onClick={onPress} style={{ width: 50, height: 28, borderRadius: 99, background: on ? C.floresta : C.border, cursor: "pointer", position: "relative", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 3, left: on ? 24 : 3, width: 22, height: 22, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
    </div>
  );
}

export default function Screen29Notificacoes() {
  const [prefs, setPrefs] = useState<Record<PrefsKey, boolean>>({
    pedido: true, ofertas: true, clube: false, indicacoes: false,
  });

  const toggle = (key: PrefsKey) => setPrefs(p => ({ ...p, [key]: !p[key] }));

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </div>
          <div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Notificações</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginTop: 1 }}>Controle o que você quer receber</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 106, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "4px 20px 32px", display: "flex", flexDirection: "column", gap: 14 }}>

        <div style={{ background: C.greenLight, borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, border: "1px solid rgba(105,112,61,0.2)" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.floresta, flexShrink: 0 }} />
          <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: C.floresta }}>
            Notificações push ativadas no seu iPhone
          </span>
        </div>

        {groups.map((g, gi) => (
          <div key={gi}>
            <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8 }}>{g.title}</div>
            <div style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden" }}>
              {g.items.map((it, ii) => (
                <div key={ii} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderBottom: ii < g.items.length - 1 ? `1px solid ${C.border}` : "none" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: F, fontWeight: 600, fontSize: 15, color: C.textPrimary, marginBottom: 2 }}>{it.label}</div>
                    <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, lineHeight: 1.4 }}>{it.sub}</div>
                  </div>
                  <Toggle on={prefs[it.key]} onPress={() => toggle(it.key)} />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div style={{ background: C.surface, borderRadius: 14, padding: "14px 16px", border: `1px solid ${C.border}`, display: "flex", gap: 10, alignItems: "flex-start" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="1.8" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 1 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <div>
            <div style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textPrimary, marginBottom: 3 }}>Permissão no sistema</div>
            <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, lineHeight: 1.5 }}>
              Para desabilitar todas as notificações, acesse Ajustes &gt; Jungle Berry &gt; Notificações no seu iPhone.
            </div>
          </div>
        </div>

        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
