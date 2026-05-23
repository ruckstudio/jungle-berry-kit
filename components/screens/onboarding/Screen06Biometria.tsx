"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { CTABtn } from "@/components/ui/ScreenPrimitives";

export default function Screen06Biometria() {
  const [activated, setActivated] = useState(false);

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.acaiDark, fontFamily: F, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* Decorative circles */}
      <div style={{ position: "absolute", top: -80, right: -60, width: 260, height: 260, borderRadius: "50%", background: "rgba(145,41,66,0.14)" }} />
      <div style={{ position: "absolute", top: 80, right: -20, width: 140, height: 140, borderRadius: "50%", background: "rgba(145,41,66,0.08)" }} />
      <div style={{ position: "absolute", bottom: -60, left: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(207,96,58,0.09)" }} />

      <StatusBar dark />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 36px", textAlign: "center" }}>
        <div style={{ width: 96, height: 96, borderRadius: 26, background: activated ? "linear-gradient(145deg, #69703D, #4A5020)" : "linear-gradient(145deg, #912942, #511927)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32, boxShadow: activated ? "0 12px 40px rgba(105,112,61,0.5)" : "0 12px 40px rgba(145,41,66,0.5)", transition: "all 0.4s ease" }}>
          <svg width="50" height="50" viewBox="0 0 52 52" fill="none" stroke="#F4E6C6" strokeWidth="2.2" strokeLinecap="round">
            <path d="M14 4H8a4 4 0 0 0-4 4v6"/><path d="M38 4h6a4 4 0 0 1 4 4v6"/>
            <path d="M14 48H8a4 4 0 0 1-4-4v-6"/><path d="M38 48h6a4 4 0 0 0 4-4v-6"/>
            <line x1="18" y1="22" x2="18" y2="22.01" strokeWidth="3.5"/>
            <line x1="34" y1="22" x2="34" y2="22.01" strokeWidth="3.5"/>
            <path d="M22 18c0 0 1-2 4-2s4 2 4 2"/>
            <path d="M18 34c0 0 3 4 8 4s8-4 8-4"/>
          </svg>
        </div>

        {activated ? (
          <>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 26, color: "#F4E6C6", marginBottom: 12 }}>Face ID ativado!</div>
            <div style={{ fontFamily: F, fontSize: 15, color: "rgba(244,230,198,0.65)", lineHeight: 1.6, marginBottom: 44 }}>Nas próximas aberturas, seu rosto é o ingresso.</div>
            <CTABtn label="Ir para o início →" variant="terra" style={{ width: "100%" }} />
          </>
        ) : (
          <>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 26, color: "#F4E6C6", marginBottom: 12 }}>Ative o Face ID</div>
            <div style={{ fontFamily: F, fontSize: 15, color: "rgba(244,230,198,0.72)", lineHeight: 1.6, marginBottom: 10 }}>Entre com um olhar. Rápido, seguro e sem senha.</div>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(244,230,198,0.35)", marginBottom: 44, lineHeight: 1.5 }}>Seus dados ficam protegidos no Keychain do iOS e nunca saem do seu aparelho.</div>
            <CTABtn label="Ativar agora" onClick={() => setActivated(true)} style={{ width: "100%", marginBottom: 14 }} />
            <div style={{ cursor: "pointer" }}>
              <span style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: "rgba(244,230,198,0.4)" }}>Agora não</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
