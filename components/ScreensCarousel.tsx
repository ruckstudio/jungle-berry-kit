"use client";

import { useRef, useState, useEffect, useCallback, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScreenShell } from "@/components/ui";
import { F } from "@/lib/brand";

export interface CarouselScreen {
  label: string;
  number: string;
  component: ReactNode;
  title: string;
  description: string;
  access: string;
  type?: "mobile" | "admin";
}

interface ScreensCarouselProps {
  screens: CarouselScreen[];
  accentColor?: string;
  scale?: number;
}

export default function ScreensCarousel({
  screens,
  accentColor = "#912942",
  scale = 0.52,
}: ScreensCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollTo = useCallback((index: number) => {
    itemRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            setActiveIndex(i);
          }
        },
        { root: track, threshold: 0.5 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, [screens.length]);

  const active = screens[activeIndex];

  const accessColor = (access: string) => {
    if (access === "Admin") return { bg: "rgba(105,112,61,0.2)", color: "#A8B87A" };
    if (access === "Público") return { bg: "rgba(79,140,210,0.2)", color: "#7AABDE" };
    return { bg: "rgba(145,41,66,0.2)", color: "#C97090" };
  };

  const chip = accessColor(active.access);

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>

      {/* ── Scroll track ── */}
      <div
        ref={trackRef}
        style={{
          display: "flex",
          overflowX: "auto",
          overflowY: "hidden",
          scrollSnapType: "x mandatory",
          gap: 32,
          padding: "40px 80px 48px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        className="hide-scrollbar"
      >
        {screens.map((s, i) => (
          <div
            key={s.label}
            ref={el => { itemRefs.current[i] = el; }}
            onClick={() => scrollTo(i)}
            style={{
              scrollSnapAlign: "center",
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0,
              cursor: "pointer",
              transition: "opacity 0.3s",
              opacity: activeIndex === i ? 1 : 0.45,
            }}
          >
            <ScreenShell
              type={s.type ?? "mobile"}
              scale={scale}
              label={s.label}
            >
              {s.component}
            </ScreenShell>
          </div>
        ))}
      </div>

      {/* ── Dot indicators ── */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 36 }}>
        {screens.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            style={{
              width: activeIndex === i ? 24 : 7,
              height: 7,
              borderRadius: 99,
              background: activeIndex === i ? accentColor : "rgba(255,255,255,0.2)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>

      {/* ── Nav arrows ── */}
      <div style={{ position: "absolute", top: "50%", left: 20, transform: "translateY(-50%)", zIndex: 10 }}>
        <NavArrow
          dir="left"
          disabled={activeIndex === 0}
          accentColor={accentColor}
          onClick={() => scrollTo(Math.max(0, activeIndex - 1))}
        />
      </div>
      <div style={{ position: "absolute", top: "50%", right: 20, transform: "translateY(-50%)", zIndex: 10 }}>
        <NavArrow
          dir="right"
          disabled={activeIndex === screens.length - 1}
          accentColor={accentColor}
          onClick={() => scrollTo(Math.min(screens.length - 1, activeIndex + 1))}
        />
      </div>

      {/* ── Description panel ── */}
      <div
        style={{
          margin: "0 40px 0",
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(12px)",
          overflow: "hidden",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            style={{ padding: "28px 36px" }}
          >
            {/* Header row */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
              <span style={{
                fontFamily: "monospace",
                fontSize: 13,
                fontWeight: 700,
                color: accentColor,
                opacity: 0.85,
              }}>
                {active.number}
              </span>
              <span style={{
                fontFamily: F,
                fontWeight: 800,
                fontSize: 18,
                color: "rgba(255,255,255,0.92)",
                letterSpacing: "-0.3px",
              }}>
                {active.title}
              </span>
              <div style={{
                marginLeft: "auto",
                background: chip.bg,
                borderRadius: 99,
                padding: "4px 12px",
              }}>
                <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: chip.color }}>
                  {active.access}
                </span>
              </div>
            </div>

            {/* Description */}
            <p style={{
              fontFamily: F,
              fontSize: 14,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.55)",
              margin: 0,
              maxWidth: 780,
            }}>
              {active.description}
            </p>

            {/* Screen counter */}
            <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontFamily: F, fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
                {activeIndex + 1} / {screens.length}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function NavArrow({
  dir,
  disabled,
  onClick,
  accentColor,
}: {
  dir: "left" | "right";
  disabled: boolean;
  onClick: () => void;
  accentColor: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: 40,
        height: 40,
        borderRadius: "50%",
        border: "1px solid rgba(255,255,255,0.12)",
        background: disabled ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.09)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.3 : 1,
        transition: "all 0.2s",
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round">
        {dir === "left"
          ? <><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></>
          : <><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></>
        }
      </svg>
    </button>
  );
}
