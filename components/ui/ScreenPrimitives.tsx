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

type TabId = "home" | "coupons" | "order" | "loyalty" | "profile";

interface TabBarProps {
  activeTab?: TabId;
}

export function TabBar({ activeTab = "home" }: TabBarProps) {
  const tabs: { id: TabId; label: string; fab?: boolean; icon: ReactNode }[] = [
    {
      id: "home",
      label: "Home",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12H3l9-9 9 9h-2" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" /><path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6" />
        </svg>
      ),
    },
    {
      id: "coupons",
      label: "Cupons",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 15l6-6" /><circle cx="9.5" cy="9.5" r="0.5" fill="currentColor" /><circle cx="14.5" cy="14.5" r="0.5" fill="currentColor" />
          <path d="M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 0 0 2v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1a1 1 0 0 0 0-2z" />
        </svg>
      ),
    },
    {
      id: "order",
      label: "Pedido",
      fab: true,
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
    },
    {
      id: "loyalty",
      label: "Clube",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
        </svg>
      ),
    },
    {
      id: "profile",
      label: "Perfil",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
      ),
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        background: C.surface,
        borderTop: `1px solid ${C.border}`,
        paddingBottom: 28,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        zIndex: 100,
      }}
    >
      {tabs.map(t => {
        if (t.fab) return (
          <div key={t.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -22 }}>
            <div style={{ width: 56, height: 56, borderRadius: 18, background: "linear-gradient(145deg, #D97050, #CF603A)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F4E6C6", boxShadow: "0 8px 24px rgba(207,96,58,0.45)" }}>{t.icon}</div>
            <span style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: C.terra, marginTop: 4 }}>Pedido</span>
          </div>
        );
        const active = activeTab === t.id;
        return (
          <div key={t.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 10, gap: 3, color: active ? C.acaiMedium : C.textMuted }}>
            {t.icon}
            <span style={{ fontFamily: F, fontSize: 10, fontWeight: active ? 700 : 500 }}>{t.label}</span>
            {active && <div style={{ width: 4, height: 4, borderRadius: "50%", background: C.acaiMedium, marginTop: -2 }} />}
          </div>
        );
      })}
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
