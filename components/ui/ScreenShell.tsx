import { ReactNode } from "react";
import PhoneBezel from "./PhoneBezel";
import BrowserChrome from "./BrowserChrome";

type ScreenType = "mobile" | "admin";

interface ScreenShellProps {
  type?: ScreenType;
  children: ReactNode;
  /** Scale applied to the outer shell for responsive grid layouts */
  scale?: number;
  /** Admin screens only: URL shown in the browser chrome */
  adminUrl?: string;
  label?: string;
}

/**
 * Unified wrapper that picks the right chrome (PhoneBezel or BrowserChrome)
 * based on the screen type. Use this as the single import point in carousel
 * and grid components — swap the type prop to change chrome.
 *
 * Usage:
 *   <ScreenShell type="mobile" scale={0.4} label="01 · Splash">
 *     <Screen01Splash />
 *   </ScreenShell>
 *
 *   <ScreenShell type="admin" adminUrl="admin.jungleberry.com.br/dashboard">
 *     <Screen34Dashboard />
 *   </ScreenShell>
 */
export default function ScreenShell({
  type = "mobile",
  children,
  scale = 1,
  adminUrl,
  label,
}: ScreenShellProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, flexShrink: 0 }}>
      {label && (
        <div
          style={{
            background: "rgba(145,41,66,0.22)",
            border: "1px solid rgba(145,41,66,0.35)",
            borderRadius: 99,
            padding: "5px 14px",
            fontSize: 11,
            fontWeight: 700,
            color: "rgba(255,255,255,0.65)",
            letterSpacing: "0.3px",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      )}

      {type === "mobile" ? (
        <PhoneBezel scale={scale}>{children}</PhoneBezel>
      ) : (
        <BrowserChrome scale={scale} url={adminUrl}>{children}</BrowserChrome>
      )}
    </div>
  );
}
