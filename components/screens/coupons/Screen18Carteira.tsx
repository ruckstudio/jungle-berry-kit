"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";
import { TabBar } from "@/components/ui/ScreenPrimitives";

type CouponOrigin = "boas-vindas" | "clube" | "campanha" | "resgate";
type CouponType = "FIXED" | "PERCENT" | "FREE" | "CASHBACK";

interface Coupon {
  code: string;
  type: CouponType;
  value: string;
  origin: CouponOrigin;
  expires: string;
  expired: boolean;
  stores: string;
}

const originCfg: Record<CouponOrigin, { bg: string; label: string }> = {
  "boas-vindas": { bg: "#CF603A", label: "Boas-vindas" },
  "clube": { bg: "#511927", label: "Clube" },
  "campanha": { bg: "#69703D", label: "Campanha" },
  "resgate": { bg: "#8B6030", label: "Resgate" },
};

const typeCfg: Record<CouponType, { label: string; color: string }> = {
  FIXED: { label: "Desconto fixo", color: "#CF603A" },
  PERCENT: { label: "Desconto %", color: "#511927" },
  FREE: { label: "Produto grátis", color: "#69703D" },
  CASHBACK: { label: "Cashback", color: "#8B6030" },
};

function CouponCard({ code, type, value, origin, expires, expired = false, stores }: Coupon) {
  const og = originCfg[origin];
  const tc = typeCfg[type];

  return (
    <div style={{ background: C.surface, borderRadius: 16, overflow: "hidden", border: `1px solid ${C.border}`, opacity: expired ? 0.55 : 1, cursor: "pointer", display: "flex" }}>
      <div style={{ width: 8, background: expired ? C.textMuted : og.bg, flexShrink: 0 }} />
      <div style={{ flex: 1, padding: "14px 16px 14px 14px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
          <div>
            <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 18, color: expired ? C.textMuted : C.textPrimary, letterSpacing: 1.5 }}>{code}</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 15, color: expired ? C.textMuted : og.bg, marginTop: 1 }}>{value}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
            <div style={{ background: expired ? "#F0E0D0" : `${og.bg}20`, borderRadius: 99, padding: "3px 8px" }}>
              <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: expired ? C.textMuted : og.bg }}>{og.label}</span>
            </div>
            <div style={{ background: expired ? C.bg : `${tc.color}15`, borderRadius: 99, padding: "2px 7px" }}>
              <span style={{ fontFamily: F, fontSize: 9, fontWeight: 600, color: expired ? C.textMuted : tc.color }}>{tc.label}</span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={expired ? C.textMuted : C.textSecond} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              <span style={{ fontFamily: F, fontSize: 11, color: expired ? C.textMuted : C.textSecond }}>{expired ? "Expirou" : "Válido até"} {expires}</span>
            </div>
            {stores && (
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span style={{ fontFamily: F, fontSize: 11, color: C.textMuted }}>{stores}</span>
              </div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: expired ? C.textMuted : C.acaiLight }}>Ver detalhes</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={expired ? C.textMuted : C.acaiLight} strokeWidth="2.2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
          </div>
        </div>
      </div>
    </div>
  );
}

const allCoupons: Coupon[] = [
  { code: "BEMVINDO5", type: "FIXED", value: "R$ 5,00 off", origin: "boas-vindas", expires: "28 mai", expired: false, stores: "Todas as lojas" },
  { code: "CLUBEJB", type: "PERCENT", value: "1.2× pontos", origin: "clube", expires: "30 mai", expired: false, stores: "Todas as lojas" },
  { code: "FRETE0", type: "FREE", value: "Frete grátis", origin: "campanha", expires: "25 mai", expired: false, stores: "Pinheiros e Jardins" },
  { code: "ACAI15OFF", type: "PERCENT", value: "15% off", origin: "campanha", expires: "20 mai", expired: false, stores: "Todas as lojas" },
  { code: "PROMO10", type: "PERCENT", value: "10% off", origin: "campanha", expires: "15 mai", expired: true, stores: "Todas as lojas" },
  { code: "CASHBACK5", type: "CASHBACK", value: "R$ 3,00 cashback", origin: "clube", expires: "10 mai", expired: true, stores: "Todas as lojas" },
];

export default function Screen18Carteira() {
  const [tab, setTab] = useState("todos");

  const filtered = allCoupons.filter(c => {
    if (tab === "ativos") return !c.expired;
    if (tab === "expirados") return c.expired;
    return true;
  });

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 24, color: C.textPrimary }}>Cupons</div>
          <div style={{ background: C.purpleLight, borderRadius: 99, padding: "6px 14px" }}>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: C.acaiLight }}>
              {allCoupons.filter(c => !c.expired).length} ativos
            </span>
          </div>
        </div>

        <div style={{ display: "flex", background: C.surface, borderRadius: 12, padding: 4, border: `1px solid ${C.border}`, marginBottom: 16 }}>
          {["todos", "ativos", "expirados"].map(t => (
            <div key={t} onClick={() => setTab(t)} style={{ flex: 1, borderRadius: 9, padding: "8px 0", display: "flex", alignItems: "center", justifyContent: "center", background: tab === t ? C.acaiMedium : "transparent", cursor: "pointer" }}>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: tab === t ? "#F4E6C6" : C.textSecond, textTransform: "capitalize" }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", top: 200, bottom: 83, left: 0, right: 0, overflowY: "auto", padding: "0 20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.length === 0 && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 200, gap: 12 }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 15l6-6" /><circle cx="9.5" cy="9.5" r="0.5" fill={C.textMuted} /><circle cx="14.5" cy="14.5" r="0.5" fill={C.textMuted} /><path d="M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 0 0 2v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1a1 1 0 0 0 0-2z" /></svg>
            <span style={{ fontFamily: F, fontSize: 14, color: C.textMuted }}>Nenhum cupom nesta categoria</span>
          </div>
        )}
        {filtered.map((c, i) => <CouponCard key={i} {...c} />)}
        <div style={{ height: 12 }} />
      </div>

      <TabBar activeTab="coupons" />
    </div>
  );
}
