"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { F } from "@/lib/brand";
import ScreensCarousel, { CarouselScreen } from "./ScreensCarousel";

interface SectionPageLayoutProps {
  sectionNumber: string;
  title: string;
  description: string;
  screenCount: number;
  accentColor?: string;
  screens: CarouselScreen[];
  scale?: number;
  backHref?: string;
}

export default function SectionPageLayout({
  sectionNumber,
  title,
  description,
  screenCount,
  accentColor = "#912942",
  screens,
  scale,
  backHref = "/screens",
}: SectionPageLayoutProps) {
  return (
    <div style={{ minHeight: "100vh", background: "#120608", fontFamily: F }}>

      {/* ── Top nav ── */}
      <nav style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "0 40px",
        height: 60,
        background: "rgba(18,6,8,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <Link href={backHref} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
            <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
          </svg>
          <span style={{ fontFamily: F, fontSize: 13, color: "rgba(255,255,255,0.45)", fontWeight: 600 }}>
            Todas as seções
          </span>
        </Link>
        <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 13 }}>/</span>
        <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>
          {title}
        </span>
      </nav>

      {/* ── Section header ── */}
      <div style={{ padding: "56px 80px 0" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <span style={{
                fontFamily: "monospace",
                fontSize: 12,
                fontWeight: 700,
                color: accentColor,
                opacity: 0.8,
                letterSpacing: "0.5px",
              }}>
                {sectionNumber}
              </span>
              <div style={{ width: 28, height: 1.5, background: accentColor, opacity: 0.4 }} />
            </div>
            <h1 style={{
              fontFamily: F,
              fontWeight: 800,
              fontSize: 42,
              color: "#fff",
              margin: "0 0 16px",
              letterSpacing: "-1px",
              lineHeight: 1.1,
            }}>
              {title}
            </h1>
            <p style={{
              fontFamily: F,
              fontSize: 16,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.45)",
              margin: 0,
              maxWidth: 560,
            }}>
              {description}
            </p>
          </div>

          <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: "20px 28px",
            textAlign: "center",
            flexShrink: 0,
          }}>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: accentColor, lineHeight: 1 }}>
              {screenCount}
            </div>
            <div style={{ fontFamily: F, fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px" }}>
              {screenCount === 1 ? "tela" : "telas"}
            </div>
          </div>
        </div>
      </div>

      {/* ── Carousel ── */}
      <div style={{ position: "relative", marginTop: 8 }}>
        <ScreensCarousel screens={screens} accentColor={accentColor} scale={scale} />
      </div>

      {/* ── Bottom padding ── */}
      <div style={{ height: 80 }} />
    </div>
  );
}
