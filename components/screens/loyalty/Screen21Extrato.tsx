"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const all = [
  { kind: "EARN", label: "Tigela Premium", sub: "Jungle Berry Pinheiros", pts: 11, date: "22 mai", icon: "🛒" },
  { kind: "EARN", label: "Conquista: 10 pedidos", sub: "Badge desbloqueado", pts: 50, date: "20 mai", icon: "🏆" },
  { kind: "REDEEM", label: "Resgate: Frete Grátis", sub: "Cupom gerado #FRETE0", pts: -80, date: "18 mai", icon: "🎁" },
  { kind: "EARN", label: "Smoothie Açaí", sub: "Jungle Berry Jardins", pts: 6, date: "15 mai", icon: "🛒" },
  { kind: "EARN", label: "Conquista: 1º pedido", sub: "Badge desbloqueado", pts: 50, date: "12 mai", icon: "🏆" },
  { kind: "EARN", label: "Tigela Tradicional", sub: "Jungle Berry Pinheiros", pts: 8, date: "10 mai", icon: "🛒" },
  { kind: "REDEEM", label: "Resgate: Açaí Grátis", sub: "Cupom gerado #ACAIFREE", pts: -150, date: "05 mai", icon: "🎁" },
  { kind: "EARN", label: "Bônus de boas-vindas", sub: "Cadastro realizado", pts: 50, date: "01 mai", icon: "⭐" },
];

export default function Screen21Extrato() {
  const [period, setPeriod] = useState("30 dias");
  const [type, setType] = useState("todos");

  const filtered = all.filter(t => type === "todos" || (type === "ganhos" ? t.pts > 0 : t.pts < 0));

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
          </div>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>Extrato de pontos</div>
        </div>
      </div>

      <div style={{ padding: "0 20px 14px" }}>
        <div style={{ background: "linear-gradient(135deg, #2B0D16, #511927)", borderRadius: 16, padding: "16px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.65)", marginBottom: 2 }}>Saldo atual</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 26, color: "#F4E6C6" }}>1.240 pts</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.65)", marginBottom: 2 }}>Este mês</div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.floresta }}>+125 pts</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 20px 8px", display: "flex", gap: 8 }}>
        {["7 dias", "30 dias", "tudo"].map(p => (
          <div key={p} onClick={() => setPeriod(p)} style={{ borderRadius: 99, padding: "7px 14px", background: period === p ? C.acaiMedium : C.surface, border: `1.5px solid ${period === p ? C.acaiMedium : C.border}`, cursor: "pointer" }}>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: period === p ? "#F4E6C6" : C.textSecond }}>{p}</span>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", background: C.surface, borderRadius: 10, border: `1px solid ${C.border}`, overflow: "hidden" }}>
          {["todos", "ganhos", "usados"].map(t => (
            <div key={t} onClick={() => setType(t)} style={{ padding: "7px 10px", background: type === t ? C.bg : "transparent", cursor: "pointer" }}>
              <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: type === t ? C.textPrimary : C.textMuted }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", top: 258, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "0 20px 20px" }}>
        {filtered.map((tx, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 0", borderBottom: i < filtered.length - 1 ? `1px solid ${C.border}` : "none" }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: tx.pts > 0 ? C.greenLight : "#FFF0EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
              {tx.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F, fontWeight: 600, fontSize: 14, color: C.textPrimary }}>{tx.label}</div>
              <div style={{ fontFamily: F, fontSize: 11, color: C.textSecond, marginTop: 1 }}>{tx.sub} · {tx.date}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 15, color: tx.pts > 0 ? C.floresta : C.terra }}>
                {tx.pts > 0 ? "+" : ""}{tx.pts} pts
              </div>
              <div style={{ fontFamily: F, fontSize: 10, color: C.textMuted, marginTop: 1 }}>{tx.pts > 0 ? "EARN" : "REDEEM"}</div>
            </div>
          </div>
        ))}
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
