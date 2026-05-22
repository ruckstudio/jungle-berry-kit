import { ADMIN_SCREEN } from "@/lib/brand";
import { CSSProperties, ReactNode } from "react";

interface BrowserChromeProps {
  children: ReactNode;
  url?: string;
  /** Scale the entire window down for grid layouts. Default 1. */
  scale?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * macOS browser window chrome — matches the .browser-chrome CSS from the
 * Claude Design admin HTML. Children render inside a 1440×900 virtual canvas
 * that is scaled down to 792×495 by default (scale=1 → ADMIN_SCREEN.scale).
 *
 * To place children in 1440-wide coordinates, always use 100% width inside.
 */
export default function BrowserChrome({
  children,
  url = "admin.jungleberry.com.br",
  scale = 1,
  className,
  style,
}: BrowserChromeProps) {
  const outerW = ADMIN_SCREEN.renderedWidth  * scale; // 792 * scale
  const outerH = ADMIN_SCREEN.renderedHeight * scale + 38 * scale; // +titlebar

  return (
    <div
      className={className}
      style={{
        width: outerW,
        height: outerH,
        flexShrink: 0,
        ...style,
      }}
    >
      {/* Scale wrapper */}
      <div
        style={{
          width: outerW / scale,
          height: outerH / scale,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <div
          style={{
            width: ADMIN_SCREEN.renderedWidth,
            borderRadius: 10,
            overflow: "hidden",
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.08), 0 40px 80px rgba(0,0,0,0.7)",
          }}
        >
          {/* Title bar */}
          <div
            style={{
              height: 38,
              background: "#2A2A2A",
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
              gap: 8,
            }}
          >
            {/* Traffic lights */}
            {(["#FF5F57", "#FEBC2E", "#28C840"] as const).map((color) => (
              <div
                key={color}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: color,
                }}
              />
            ))}

            {/* URL bar */}
            <div
              style={{
                flex: 1,
                margin: "0 12px",
                height: 22,
                background: "rgba(255,255,255,0.08)",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                padding: "0 10px",
              }}
            >
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.45)",
                }}
              >
                {url}
              </span>
            </div>
          </div>

          {/* Screen area — scaled from 1440×900 to 792×495 */}
          <div
            style={{
              width: ADMIN_SCREEN.renderedWidth,
              height: ADMIN_SCREEN.renderedHeight,
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Inner canvas at full 1440×900 then scaled */}
            <div
              style={{
                width: ADMIN_SCREEN.designWidth,
                height: ADMIN_SCREEN.designHeight,
                transform: `scale(${ADMIN_SCREEN.scale})`,
                transformOrigin: "top left",
                position: "absolute",
                top: 0,
                left: 0,
                display: "flex",
                overflow: "hidden",
              }}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
