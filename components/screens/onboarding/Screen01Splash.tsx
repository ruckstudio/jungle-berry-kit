import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { CTABtn, LogoMark } from "@/components/ui/ScreenPrimitives";

/**
 * Tela 01 — Splash
 * Ponto de entrada do app. Logo centralizado sobre ilustração Amazônica.
 * Redireciona para Home (token válido) ou Onboarding (primeira vez).
 */
export default function Screen01Splash() {
  return (
    <div
      style={{
        width: SCREEN.width,
        height: SCREEN.height,
        position: "relative",
        overflow: "hidden",
        background: "#C41F5A",
        fontFamily: F,
      }}
    >
      {/* Background illustration */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(/assets/brand/hero-illustration.png)",
          backgroundSize: "cover",
          backgroundPosition: "left center",
        }}
      />

      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, transparent 38%, rgba(30,5,18,0.75) 100%)",
        }}
      />

      <StatusBar dark={false} />

      {/* Logo card */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -58%)",
          zIndex: 20,
          background: "#FFFFFF",
          padding: "28px 36px 22px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minWidth: 188,
        }}
      >
        <LogoMark size={42} color={C.acaiDark} />
        <div
          style={{
            width: "100%",
            height: 1,
            background: "#EDE0D0",
            margin: "14px 0 12px",
          }}
        />
        <div
          style={{
            fontFamily: F,
            fontWeight: 600,
            fontSize: 10,
            color: C.acaiMedium,
            letterSpacing: 3.5,
            textTransform: "uppercase",
          }}
        >
          Made in Brazil
        </div>
      </div>

      {/* Bottom CTAs */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          padding: "0 28px 48px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <CTABtn label="Começar agora" />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <span
            style={{
              fontFamily: F,
              fontSize: 14,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            Já tenho uma conta
          </span>
          <span
            style={{
              fontFamily: F,
              fontSize: 14,
              fontWeight: 800,
              color: "#fff",
            }}
          >
            Entrar
          </span>
        </div>
      </div>
    </div>
  );
}
