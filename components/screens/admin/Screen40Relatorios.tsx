"use client";
import { useState } from "react";
import { A, F, BrowserChrome, Topbar, Table, Badge, Btn } from "./AdminPrimitives";

const tiers = [
  { name: "Bronze",   pct: 52, count: 1240, color: "#CD7F32" },
  { name: "Silver",   pct: 30, count: 714,  color: "#9B9EA8" },
  { name: "Gold",     pct: 13, count: 310,  color: "#D4A017" },
  { name: "Platinum", pct: 5,  count: 119,  color: "#6A5ACD" },
];

const coupons = [
  { code: "JADE20",    issued: 200, used: 164, conv: 82 },
  { code: "BEMVINDO5", issued: 142, used: 96,  conv: 68 },
  { code: "FRETE0",    issued: 100, used: 56,  conv: 56 },
  { code: "CLUBEJB",   issued: 200, used: 89,  conv: 45 },
];

const nearUpgrade = [
  { name: "Ana Lima",  tier: "Bronze", pts: 920,  next: 1000, pct: 92 },
  { name: "Carlos S.", tier: "Silver", pts: 1890, next: 2000, pct: 95 },
  { name: "Pedro A.",  tier: "Bronze", pts: 850,  next: 1000, pct: 85 },
  { name: "Julia M.",  tier: "Gold",   pts: 4750, next: 5000, pct: 95 },
];

const emitted  = [1200, 1800, 2200, 1950, 2800, 3100];
const redeemed = [400,  600,  900,  750,  1100, 1400];
const months   = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"];
const maxPts   = Math.max(...emitted);

function RelatoriosContent() {
  const [period, setPeriod] = useState("30d");

  return (
    <div style={{ flex: 1, height: 900, display: "flex", flexDirection: "column", background: A.bg, overflow: "hidden" }}>
      <Topbar title="Relatórios & Fidelidade" breadcrumb="2.383 clientes · Temporada 2025" action={
        <div style={{ display: "flex", gap: 8 }}>
          {["7d", "30d", "90d", "12m"].map(p => (
            <div key={p} onClick={() => setPeriod(p)} style={{ padding: "7px 14px", borderRadius: 8, background: period === p ? A.primary : A.surface, border: `1.5px solid ${period === p ? A.primary : A.border}`, cursor: "pointer" }}>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: period === p ? "#fff" : A.textB }}>{p}</span>
            </div>
          ))}
          <div style={{ background: A.textH, borderRadius: 8, padding: "7px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F4E6C6" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: "#F4E6C6" }}>Exportar CSV</span>
          </div>
        </div>
      } />

      <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1, background: A.surface, borderRadius: 12, padding: "20px", border: `1px solid ${A.border}` }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH, marginBottom: 16 }}>Distribuição por nível</div>
            {tiers.map((t, i) => (
              <div key={i} style={{ marginBottom: i < 3 ? 14 : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <div style={{ width: 9, height: 9, borderRadius: "50%", background: t.color }} />
                    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: A.textH }}>{t.name}</span>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <span style={{ fontFamily: F, fontSize: 12, color: A.textM }}>{t.count} clientes</span>
                    <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: A.textH }}>{t.pct}%</span>
                  </div>
                </div>
                <div style={{ height: 7, background: A.border, borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ width: `${t.pct}%`, height: "100%", background: t.color, borderRadius: 99 }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ flex: 1.5, background: A.surface, borderRadius: 12, padding: "20px", border: `1px solid ${A.border}` }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH, marginBottom: 16 }}>Pontos emitidos vs. resgatados</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 120 }}>
              {months.map((m, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: "100%", display: "flex", gap: 2, alignItems: "flex-end", height: 100 }}>
                    <div style={{ flex: 1, background: `${A.primary}99`, borderRadius: "3px 3px 0 0", height: `${(emitted[i] / maxPts) * 100}%` }} />
                    <div style={{ flex: 1, background: `${A.success}99`, borderRadius: "3px 3px 0 0", height: `${(redeemed[i] / maxPts) * 100}%` }} />
                  </div>
                  <span style={{ fontFamily: F, fontSize: 10, color: A.textM }}>{m}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
              {[["Emitidos", A.primary], ["Resgatados", A.success]].map(([l, c], i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: `${c}99` }} />
                  <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1, background: A.surface, borderRadius: 12, padding: "20px", border: `1px solid ${A.border}` }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH, marginBottom: 14 }}>Ranking de cupons</div>
            <Table
              headers={["Código", "Emitidos", "Usados", "Conversão"]}
              rows={coupons.map(c => [
                <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 12, color: A.textH }}>{c.code}</span>,
                String(c.issued),
                String(c.used),
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 50, height: 5, background: A.border, borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ width: `${c.conv}%`, height: "100%", background: c.conv > 60 ? A.success : A.primary, borderRadius: 99 }} />
                  </div>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 12, color: c.conv > 60 ? A.success : A.textB }}>{c.conv}%</span>
                </div>,
              ])}
            />
          </div>

          <div style={{ flex: 1, background: A.surface, borderRadius: 12, padding: "20px", border: `1px solid ${A.border}` }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: A.textH }}>Próximos a subir de nível</div>
              <div style={{ background: "#FFF8E0", borderRadius: 99, padding: "3px 10px" }}>
                <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "#8A6010" }}>Oportunidade</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {nearUpgrade.map((u, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#F5E8E0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontFamily: F, fontWeight: 800, fontSize: 11, color: A.textH }}>{u.name.split(" ").map(w => w[0]).join("")}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: A.textH }}>{u.name}</span>
                      <span style={{ fontFamily: F, fontSize: 11, color: A.textM }}>{u.pts}/{u.next} pts</span>
                    </div>
                    <div style={{ height: 5, background: A.border, borderRadius: 99, overflow: "hidden" }}>
                      <div style={{ width: `${u.pct}%`, height: "100%", background: A.warning, borderRadius: 99 }} />
                    </div>
                  </div>
                  <Badge label={u.tier} color="amber" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Screen40Relatorios() {
  return (
    <BrowserChrome activeNav="relatorios">
      <RelatoriosContent />
    </BrowserChrome>
  );
}
