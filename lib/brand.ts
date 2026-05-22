// Brand design tokens — single source of truth for all screen components.
// These mirror the CSS variables in globals.css and the original C{} object
// from the Claude Design HTMLs.

export const C = {
  // Core palette
  acaiDark:   "#2B0D16",
  acaiMedium: "#511927",
  acaiLight:  "#912942",
  sol:        "#F4E6C6",
  floresta:   "#69703D",
  terra:      "#CF603A",

  // Light-background UI (used inside phone screens)
  bg:         "#FAF5EE",
  surface:    "#FFFFFF",
  border:     "#EDE0D0",

  // Text hierarchy (on light bg)
  textPrimary: "#2B0D16",
  textSecond:  "#7A4050",
  textMuted:   "#BFA8A0",

  // Tints
  purpleLight: "#F5E0E6",
  greenLight:  "#E8EDD4",
  solMid:      "#E8C898",
} as const;

export type BrandColor = keyof typeof C;

// Gradient presets used by CTABtn variants
export const G = {
  terra: "linear-gradient(145deg, #D97050, #CF603A)",
  acai:  "linear-gradient(145deg, #912942, #511927)",
  dark:  "linear-gradient(145deg, #511927, #2B0D16)",
} as const;

export type GradientVariant = keyof typeof G;

// Shadow presets matching gradient variants
export const S = {
  terra: "rgba(207,96,58,0.38)",
  acai:  "rgba(81,25,39,0.35)",
  dark:  "rgba(43,13,22,0.35)",
} as const;

// Font stack — used via CSS var in layout, fallback here for inline styles
export const F = "var(--font-body), 'Plus Jakarta Sans', system-ui, sans-serif";

// Screen dimensions (logical pixels — iPhone 14 Pro)
export const SCREEN = {
  width:  390,
  height: 844,
} as const;

// Admin screen dimensions (1440p design scaled to 55%)
export const ADMIN_SCREEN = {
  designWidth:  1440,
  designHeight: 900,
  scale:        0.55,
  get renderedWidth()  { return this.designWidth  * this.scale; }, // 792
  get renderedHeight() { return this.designHeight * this.scale; }, // 495
} as const;
