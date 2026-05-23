"use client";
import { useState } from "react";
import { C, F, SCREEN } from "@/lib/brand";
import StatusBar from "@/components/ui/StatusBar";

const faqs = [
  { q: "Como acumulo pontos?", a: "A cada pedido realizado pelo app você ganha pontos com base no valor total. O multiplicador varia por nível: Bronze 1×, Silver 1.2×, Gold 1.5×, Platinum 2×." },
  { q: "Quando os pontos expiram?", a: "Os pontos têm validade de 12 meses a partir da data de cada transação. O saldo é recalculado em janela móvel." },
  { q: "Como usar um cupom?", a: "Na tela de sacola, insira o código do cupom no campo indicado e toque em \"Aplicar\". O desconto é aplicado imediatamente." },
  { q: "Posso cancelar um pedido?", a: "Sim, enquanto o status for \"Recebido\" você pode cancelar na tela de acompanhamento. Após iniciar o preparo, o cancelamento precisa ser feito via suporte." },
  { q: "Como subir de nível no Clube?", a: "Acumule pontos em pedidos. Bronze parte do zero, Silver exige 1.000 pts, Gold 2.000 pts, e Platinum 5.000 pts — todos medidos nos últimos 12 meses." },
  { q: "O cashback tem prazo de validade?", a: "O saldo de cashback expira em 90 dias após ser creditado. Use-o na próxima compra para não perder." },
];

const termsText = [
  { h: "1. Aceitação dos Termos", p: "Ao utilizar o aplicativo Jungle Berry, você concorda com estes Termos de Uso. O uso continuado após alterações implica aceitação das novas condições." },
  { h: "2. Conta de usuário", p: "Você é responsável pela segurança da sua conta e por todas as atividades realizadas com suas credenciais. Notifique-nos imediatamente em caso de uso não autorizado." },
  { h: "3. Pedidos e pagamentos", p: "Os pedidos são processados após confirmação de pagamento pelo gateway. Nos reservamos o direito de cancelar pedidos em casos de indisponibilidade ou suspeita de fraude." },
  { h: "4. Programa de fidelidade", p: "Os pontos do Clube Jungle Berry não têm valor monetário e não são transferíveis. As regras do programa podem ser alteradas com aviso de 30 dias." },
];

export default function Screen31FAQ() {
  const [tab, setTab] = useState("FAQ");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const filtered = faqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()));

  const headerTitle = tab === "FAQ" ? "Central de ajuda" : tab === "Termos" ? "Termos de Uso" : "Política de Privacidade";

  return (
    <div style={{ width: SCREEN.width, height: SCREEN.height, background: C.bg, fontFamily: F, position: "relative", overflow: "hidden" }}>
      <StatusBar />

      <div style={{ padding: "10px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", background: C.surface }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </div>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>{headerTitle}</div>
        </div>
      </div>

      <div style={{ padding: "0 20px 12px", display: "flex", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        {["FAQ", "Termos", "Privacidade"].map(t => (
          <div key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "10px 4px", textAlign: "center", cursor: "pointer", borderBottom: `2.5px solid ${tab === t ? C.acaiLight : "transparent"}` }}>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: tab === t ? 700 : 500, color: tab === t ? C.acaiLight : C.textMuted }}>{t}</span>
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", top: 186, bottom: 0, left: 0, right: 0, overflowY: "auto", padding: "12px 20px 20px" }}>

        {tab === "FAQ" && (
          <>
            <div style={{ background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "11px 14px", display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar na central de ajuda..." style={{ border: "none", outline: "none", flex: 1, fontFamily: F, fontSize: 14, color: C.textPrimary, background: "transparent" }} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {filtered.map((f, i) => (
                <div key={i} style={{ background: C.surface, borderRadius: 14, border: `1px solid ${expanded === i ? C.purpleLight : C.border}`, overflow: "hidden" }}>
                  <div onClick={() => setExpanded(expanded === i ? null : i)} style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                    <div style={{ flex: 1, fontFamily: F, fontWeight: 600, fontSize: 14, color: C.textPrimary }}>{f.q}</div>
                    <div style={{ transform: expanded === i ? "rotate(180deg)" : "none", color: C.textMuted }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                  </div>
                  {expanded === i && (
                    <div style={{ padding: "0 16px 14px", fontFamily: F, fontSize: 13, color: C.textSecond, lineHeight: 1.6, borderTop: `1px solid ${C.border}` }}>
                      <div style={{ paddingTop: 10 }}>{f.a}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, marginTop: 40 }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="1.3" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <span style={{ fontFamily: F, fontSize: 14, color: C.textMuted }}>Nenhum resultado encontrado</span>
              </div>
            )}

            <div style={{ marginTop: 20, background: C.purpleLight, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", border: "1px solid rgba(145,41,66,0.12)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="1.8" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: C.acaiMedium }}>Não encontrou sua resposta?</div>
                <div style={{ fontFamily: F, fontSize: 12, color: C.acaiLight }}>Fale com nossa equipe de suporte</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.acaiLight} strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          </>
        )}

        {(tab === "Termos" || tab === "Privacidade") && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontFamily: F, fontSize: 11, color: C.textMuted }}>Última atualização: 01 de maio de 2025</div>
            {termsText.map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: C.textPrimary, marginBottom: 6 }}>{s.h}</div>
                <div style={{ fontFamily: F, fontSize: 13, color: C.textSecond, lineHeight: 1.6 }}>{s.p}</div>
              </div>
            ))}
            <div style={{ background: C.surface, borderRadius: 14, padding: "14px 16px", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textSecond} strokeWidth="1.8" strokeLinecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.acaiLight, cursor: "pointer" }}>Ver documento completo</span>
            </div>
            <div style={{ height: 16 }} />
          </div>
        )}
      </div>
    </div>
  );
}
