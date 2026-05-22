"use client";

import { C, F, G, S, GradientVariant } from "@/lib/brand";
import { CSSProperties, ReactNode } from "react";

// ─── Field ───────────────────────────────────────────────────────────────────

interface FieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  suffix?: ReactNode;
  bg?: string;
}

export function Field({ label, type = "text", placeholder, suffix, bg }: FieldProps) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label
        style={{
          fontFamily: F,
          fontSize: 12,
          fontWeight: 600,
          color: C.textSecond,
          display: "block",
          marginBottom: 5,
        }}
      >
        {label}
      </label>
      <div
        style={{
          background: bg || C.bg,
          border: `1.5px solid ${C.border}`,
          borderRadius: 12,
          padding: "13px 16px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <input
          type={type}
          placeholder={placeholder}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            fontFamily: F,
            fontSize: 15,
            color: C.textPrimary,
            background: "transparent",
            width: "100%",
          }}
        />
        {suffix}
      </div>
    </div>
  );
}

// ─── CTA Button ──────────────────────────────────────────────────────────────

interface CTABtnProps {
  label: string;
  variant?: GradientVariant;
  style?: CSSProperties;
  onClick?: () => void;
}

export function CTABtn({ label, variant = "terra", style = {}, onClick }: CTABtnProps) {
  return (
    <div
      onClick={onClick}
      style={{
        background: G[variant],
        borderRadius: 14,
        padding: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 6px 20px ${S[variant]}`,
        cursor: "pointer",
        ...style,
      }}
    >
      <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.sol }}>
        {label}
      </span>
    </div>
  );
}

// ─── Back Button ─────────────────────────────────────────────────────────────

interface BackBtnProps {
  onClick?: () => void;
}

export function BackBtn({ onClick }: BackBtnProps) {
  return (
    <div
      onClick={onClick}
      style={{
        width: 36,
        height: 36,
        borderRadius: 10,
        border: `1.5px solid ${C.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke={C.textPrimary}
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
      </svg>
    </div>
  );
}

// ─── Logo Mark ───────────────────────────────────────────────────────────────

interface LogoMarkProps {
  size?: number;
  color?: string;
}

export function LogoMark({ size = 28, color = C.acaiDark }: LogoMarkProps) {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: F,
          fontWeight: 800,
          fontSize: size,
          color,
          letterSpacing: -0.5,
          lineHeight: 1,
        }}
      >
        Jungle
        <sup
          style={{
            fontSize: size * 0.35,
            fontWeight: 700,
            verticalAlign: "super",
            lineHeight: 0,
            marginLeft: 1,
          }}
        >
          ®
        </sup>
      </div>
      <div
        style={{
          fontFamily: F,
          fontWeight: 800,
          fontSize: size,
          color,
          letterSpacing: -0.5,
          lineHeight: 1.1,
        }}
      >
        Berry
      </div>
    </div>
  );
}

// ─── Divider Row ─────────────────────────────────────────────────────────────

interface DividerRowProps {
  label?: string;
}

export function DividerRow({ label = "ou" }: DividerRowProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        margin: "16px 0",
      }}
    >
      <div style={{ flex: 1, height: 1, background: C.border }} />
      <span style={{ fontFamily: F, fontSize: 12, color: C.textMuted }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: C.border }} />
    </div>
  );
}

// ─── Social Button ───────────────────────────────────────────────────────────

interface SocialBtnProps {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
}

export function SocialBtn({ icon, label, onClick }: SocialBtnProps) {
  return (
    <div
      onClick={onClick}
      style={{
        border: `1.5px solid ${C.border}`,
        borderRadius: 14,
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        cursor: "pointer",
        background: C.surface,
      }}
    >
      {icon}
      <span style={{ fontFamily: F, fontWeight: 600, fontSize: 15, color: C.textPrimary }}>
        {label}
      </span>
    </div>
  );
}

// ─── Nav Tab Bar ─────────────────────────────────────────────────────────────

interface Tab {
  icon: ReactNode;
  label: string;
  active?: boolean;
}

interface TabBarProps {
  tabs: Tab[];
}

export function TabBar({ tabs }: TabBarProps) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 83,
        background: C.surface,
        borderTop: `1px solid ${C.border}`,
        display: "flex",
        alignItems: "flex-start",
        paddingTop: 10,
        zIndex: 100,
      }}
    >
      {tabs.map(({ icon, label, active }, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            cursor: "pointer",
          }}
        >
          <div style={{ color: active ? C.acaiLight : C.textMuted }}>{icon}</div>
          <span
            style={{
              fontFamily: F,
              fontSize: 10,
              fontWeight: active ? 700 : 500,
              color: active ? C.acaiLight : C.textMuted,
            }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Section Header (inside screen) ─────────────────────────────────────────

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  left?: ReactNode;
  right?: ReactNode;
}

export function ScreenHeader({ title, subtitle, left, right }: ScreenHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 24px 8px",
      }}
    >
      {left || <div style={{ width: 36 }} />}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: F,
            fontWeight: 700,
            fontSize: 16,
            color: C.textPrimary,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontFamily: F,
              fontSize: 12,
              color: C.textMuted,
              marginTop: 2,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
      {right || <div style={{ width: 36 }} />}
    </div>
  );
}
