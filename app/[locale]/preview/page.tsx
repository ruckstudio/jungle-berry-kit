"use client";

import { ScreenShell } from "@/components/ui";
import Screen01Splash from "@/components/screens/onboarding/Screen01Splash";

/**
 * Temporary dev preview route — validates PhoneBezel + BrowserChrome rendering.
 * Remove or hide behind a flag before production.
 */
export default function PreviewPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#1A0A08",
        display: "flex",
        flexDirection: "column",
        gap: 48,
        padding: "80px 60px",
      }}
    >
      {/* Section: mobile bezels at different scales */}
      <div>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 11,
            fontWeight: 700,
            color: "rgba(255,255,255,0.25)",
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: 32,
          }}
        >
          PhoneBezel — scale variants
        </p>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 32, flexWrap: "wrap" }}>
          <ScreenShell type="mobile" scale={1} label="01 · Splash · scale 1.0">
            <Screen01Splash />
          </ScreenShell>
          <ScreenShell type="mobile" scale={0.6} label="01 · Splash · scale 0.6">
            <Screen01Splash />
          </ScreenShell>
          <ScreenShell type="mobile" scale={0.4} label="01 · Splash · scale 0.4">
            <Screen01Splash />
          </ScreenShell>
        </div>
      </div>

      {/* Section: browser chrome */}
      <div>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 11,
            fontWeight: 700,
            color: "rgba(255,255,255,0.25)",
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: 32,
          }}
        >
          BrowserChrome — admin placeholder
        </p>
        <ScreenShell
          type="admin"
          adminUrl="admin.jungleberry.com.br/dashboard"
          label="34 · Dashboard Admin"
        >
          {/* Admin screen placeholder — real component in B2 */}
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "#1A0810",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(244,230,198,0.3)",
              fontFamily: "monospace",
              fontSize: 20,
            }}
          >
            Admin Screen 34 — coming in B2
          </div>
        </ScreenShell>
      </div>
    </div>
  );
}
