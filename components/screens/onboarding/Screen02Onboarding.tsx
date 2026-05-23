"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { CTABtn } from "@/components/ui/ScreenPrimitives";

const SLIDES = [
  { bg: "linear-gradient(160deg, #F4E6C6 0%, #E0C090 100%)", dark: false, illuSub: "açaí · pedido", title: "Peça com facilidade", sub: "Monte seu açaí do jeito que você gosta, em poucos toques." },
  { bg: "linear-gradient(160deg, #511927 0%, #912942 100%)", dark: true,  illuSub: "pontos · clube",  title: "Acumule pontos",     sub: "Ganhe pontos em cada pedido e suba de nível no Clube Jungle Berry." },
  { bg: "linear-gradient(160deg, #3A4A1A 0%, #69703D 100%)", dark: true,  illuSub: "cupons · ofertas", title: "Cupons exclusivos",  sub: "Ofertas feitas pra você. Mais desconto, mais açaí — todo dia." },
];

export default function Screen02Onboarding() {
  const [idx, setIdx] = useState(0);
  const s = SLIDES[idx];

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, position: "relative", overflow: "hidden", background: s.bg, fontFamily: F, transition: "background 0.35s ease" }}>
      <StatusBar dark={s.dark} />

      {idx < 2 && (
        <div onClick={() => setIdx(2)} style={{ position: "absolute", top: 50, right: 20, zIndex: 10, padding: "6px 14px", borderRadius: 99, background: s.dark ? "rgba(255,255,255,0.12)" : "rgba(43,13,22,0.08)", cursor: "pointer" }}>
          <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: s.dark ? "rgba(244,230,198,0.75)" : C.textSecond }}>Pular</span>
        </div>
      )}

      <div style={{ height: 360, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 220, height: 220, borderRadius: "50%", background: s.dark ? "rgba(255,255,255,0.07)" : "rgba(43,13,22,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 140, height: 140, borderRadius: "50%", background: s.dark ? "rgba(255,255,255,0.1)" : "rgba(43,13,22,0.08)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
            <span style={{ fontFamily: "monospace", fontSize: 10, color: s.dark ? "rgba(244,230,198,0.4)" : "rgba(43,13,22,0.25)", textAlign: "center" }}>ilustração</span>
            <span style={{ fontFamily: "monospace", fontSize: 9, color: s.dark ? "rgba(244,230,198,0.3)" : "rgba(43,13,22,0.18)", textAlign: "center" }}>{s.illuSub}</span>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 32px 44px", background: s.dark ? "rgba(0,0,0,0.18)" : "rgba(255,255,255,0.28)", backdropFilter: "blur(10px)", borderRadius: "24px 24px 0 0" }}>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 22 }}>
          {[0, 1, 2].map(i => (
            <div key={i} onClick={() => setIdx(i)} style={{ height: 6, borderRadius: 99, cursor: "pointer", transition: "all 0.3s ease", width: i === idx ? 24 : 8, background: s.dark ? (i === idx ? "#F4E6C6" : "rgba(244,230,198,0.25)") : (i === idx ? "#511927" : "rgba(81,25,39,0.2)") }} />
          ))}
        </div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 24, color: s.dark ? "#F4E6C6" : C.acaiDark, marginBottom: 10, lineHeight: 1.2 }}>{s.title}</div>
        <div style={{ fontFamily: F, fontSize: 15, color: s.dark ? "rgba(244,230,198,0.75)" : C.textSecond, marginBottom: 28, lineHeight: 1.6 }}>{s.sub}</div>
        <CTABtn label={idx === 2 ? "Começar" : "Próximo"} onClick={() => idx < 2 ? setIdx(idx + 1) : undefined} variant={s.dark ? "terra" : "dark"} />
      </div>
    </div>
  );
}
