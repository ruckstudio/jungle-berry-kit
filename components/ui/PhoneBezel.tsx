import { SCREEN } from "@/lib/brand";
import { CSSProperties, ReactNode } from "react";

interface PhoneBezelProps {
  children: ReactNode;
  /** Scale the entire bezel down for grid layouts. Default 1. */
  scale?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * iPhone 14 Pro bezel — matches the .phone-bezel CSS from Claude Design HTMLs.
 * Children render inside the 390×844 screen area. The dynamic island,
 * side buttons, and home indicator are purely decorative chrome.
 */
export default function PhoneBezel({
  children,
  scale = 1,
  className,
  style,
}: PhoneBezelProps) {
  const bezelPad = 12;
  const bezelW = SCREEN.width + bezelPad * 2; // 414
  const bezelH = SCREEN.height + bezelPad * 2; // 868

  return (
    <div
      className={className}
      style={{
        width: bezelW * scale,
        height: bezelH * scale,
        flexShrink: 0,
        ...style,
      }}
    >
      {/* Scale wrapper so children see 414×868 logical px regardless of scale */}
      <div
        style={{
          width: bezelW,
          height: bezelH,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {/* Outer bezel frame */}
        <div
          style={{
            width: bezelW,
            height: bezelH,
            background: "#1A1A1A",
            borderRadius: 54,
            padding: bezelPad,
            boxShadow:
              "0 0 0 1.5px #3A3A3A, 0 0 0 3px #222, 0 40px 80px rgba(0,0,0,0.65)",
            position: "relative",
          }}
        >
          {/* Dynamic Island */}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: "50%",
              transform: "translateX(-50%)",
              width: 120,
              height: 34,
              background: "#000",
              borderRadius: 20,
              zIndex: 30,
            }}
          />

          {/* Side buttons — decorative */}
          {/* Power button (right) */}
          <div
            style={{
              position: "absolute",
              right: -3,
              top: 130,
              width: 3,
              height: 80,
              background: "#2A2A2A",
              borderRadius: "0 2px 2px 0",
            }}
          />
          {/* Silent switch (left) */}
          <div
            style={{
              position: "absolute",
              left: -3,
              top: 100,
              width: 3,
              height: 34,
              background: "#2A2A2A",
              borderRadius: "2px 0 0 2px",
            }}
          />
          {/* Volume up (left) */}
          <div
            style={{
              position: "absolute",
              left: -3,
              top: 152,
              width: 3,
              height: 66,
              background: "#2A2A2A",
              borderRadius: "2px 0 0 2px",
            }}
          />
          {/* Volume down (left) */}
          <div
            style={{
              position: "absolute",
              left: -3,
              top: 232,
              width: 3,
              height: 66,
              background: "#2A2A2A",
              borderRadius: "2px 0 0 2px",
            }}
          />

          {/* Screen area */}
          <div
            style={{
              width: SCREEN.width,
              height: SCREEN.height,
              borderRadius: 44,
              overflow: "hidden",
              position: "relative",
              background: "#FAF5EE",
            }}
          >
            {children}

            {/* Home indicator */}
            <div
              style={{
                position: "absolute",
                bottom: 8,
                left: "50%",
                transform: "translateX(-50%)",
                width: 134,
                height: 5,
                background: "rgba(0,0,0,0.25)",
                borderRadius: 99,
                zIndex: 200,
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
