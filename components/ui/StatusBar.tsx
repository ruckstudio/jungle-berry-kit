import { C, F } from "@/lib/brand";
import { CSSProperties } from "react";

interface StatusBarProps {
  /** "dark" = sol/cream text (for dark-bg screens). Default false = acaiDark text. */
  dark?: boolean;
  style?: CSSProperties;
}

/**
 * iOS status bar — 9:41 time + signal/wifi/battery icons.
 * Faithful reproduction of the StatusBar component from the Claude Design HTMLs.
 */
export default function StatusBar({ dark = false, style }: StatusBarProps) {
  const color = dark ? C.sol : C.acaiDark;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 24px 8px",
        position: "relative",
        zIndex: 20,
        ...style,
      }}
    >
      {/* Time */}
      <span
        style={{
          fontFamily: F,
          fontWeight: 700,
          fontSize: 15.5,
          color,
        }}
      >
        9:41
      </span>

      {/* Icons cluster */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* Signal bars */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill={color}>
          <rect x="0"    y="7"   width="3" height="5"  rx="0.8" />
          <rect x="4.5"  y="4.5" width="3" height="7.5" rx="0.8" />
          <rect x="9"    y="2"   width="3" height="10"  rx="0.8" />
          <rect x="13.5" y="0"   width="3" height="12"  rx="0.8" />
        </svg>

        {/* WiFi */}
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M8 9.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" fill={color} stroke="none" />
          <path d="M4.5 7C5.6 5.8 6.7 5.2 8 5.2S10.4 5.8 11.5 7" />
          <path d="M1.5 4.5C3.2 2.7 5.5 1.5 8 1.5S12.8 2.7 14.5 4.5" />
        </svg>

        {/* Battery */}
        <svg width="26" height="12" viewBox="0 0 26 12">
          <rect
            x="0.5" y="0.5" width="22" height="11" rx="3"
            stroke={color} strokeOpacity="0.4" fill="none"
          />
          <rect x="2" y="2" width="18" height="8" rx="1.5" fill={color} />
          <path
            d="M24 4v4c.9-.4 1.5-1.1 1.5-2S24.9 4.4 24 4Z"
            fill={color} opacity="0.4"
          />
        </svg>
      </div>
    </div>
  );
}
