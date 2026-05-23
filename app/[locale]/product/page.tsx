"use client";

import Link from "next/link";
import { useState } from "react";
import { F, C } from "@/lib/brand";

// ── Shared primitives ──────────────────────────────────────────────────────

function Badge({ label, color = "#912942" }: { label: string; color?: string }) {
  return (
    <span style={{
      display: "inline-block",
      background: `${color}22`,
      border: `1px solid ${color}44`,
      borderRadius: 99,
      padding: "3px 10px",
      fontFamily: F,
      fontSize: 11,
      fontWeight: 700,
      color,
      letterSpacing: "0.2px",
    }}>
      {label}
    </span>
  );
}

function DecisionCard({ num, title, body, badges = [] }: { num: string; title: string; body: string; badges?: string[] }) {
  const colors = ["#912942", "#A8781A", "#69703D", "#4A8CC2", "#CF603A", "#6A5ACD"];
  const color = colors[parseInt(num, 36) % colors.length] || "#912942";
  return (
    <div style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 14,
      padding: "20px 22px",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 10 }}>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: color,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 12, color: "#fff" }}>{num}</span>
        </div>
        <div style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: "#fff", lineHeight: 1.3, paddingTop: 3 }}>
          {title}
        </div>
      </div>
      <p style={{ fontFamily: F, fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.5)", margin: "0 0 12px 42px" }}>
        {body}
      </p>
      {badges.length > 0 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginLeft: 42 }}>
          {badges.map(b => <Badge key={b} label={b} color={color} />)}
        </div>
      )}
    </div>
  );
}

// ── Flow slide data ────────────────────────────────────────────────────────

const flows = [
  {
    tag: "FLUXO · CADASTRO & AUTENTICAÇÃO",
    title: "Entrar é rápido,\nsem fricção",
    subtitle: "Login social, biometria pós-cadastro e validação de dados — o cliente entra em poucos toques e o app aprende quem é ele.",
    slide: "04 / 11",
    accentColor: "#912942",
    decisions: [
      { num: "A", title: "Login social ao lado do e-mail", body: "Apple ID obrigatório no iOS (regra da App Store quando tem outros logins). Google ampliado pelo alcance no Brasil.", badges: ["Sign in with Apple", "Google OAuth"] },
      { num: "B", title: "ViaCEP em tempo real", body: "Ao digitar CEP, preenche rua/bairro/cidade automaticamente. API gratuita, latência baixa, melhora muito a sensacao de app rapido.", badges: ["API pública gratuita"] },
      { num: "C", title: "Biometria após o 1º login", body: "Plugin Capacitor de biometria. Token JWT fica no Keychain (iOS) / Keystore (Android). Próximas aberturas usam Face ID.", badges: ["Capacitor Biometric"] },
      { num: "D", title: "Recompensa de boas-vindas", body: "Cupom BEMVINDO5 + 50 pontos iniciais. Aciona o ciclo de fidelidade já no primeiro pedido.", badges: [] },
    ],
    diagram: [
      ["Abre app", "→", "Já tem conta?"],
      ["Não → Cadastro", "→", "ViaCEP autocomplete"],
      ["CPF válido?", "→", "Habilitar Face ID?"],
      ["Cupom BEMVINDO + 50 pts", "→", "🏠 Home autenticada"],
      ["Sim → Escolhe método", "→", "E-mail / Apple / Google"],
      ["Login", "→", "Salva token Keychain", "→", "🏠 Home"],
    ],
  },
  {
    tag: "FLUXO · PEDIDO COMPLETO",
    title: "Do cardápio\nao balcão",
    subtitle: "O caminho crítico do app. 7 etapas, lineares, com pontos de retorno em qualquer momento. É onde mora a receita.",
    slide: "05 / 11",
    accentColor: "#CF603A",
    decisions: [
      { num: "1", title: "Toppings com regras reais", body: "Min/max por grupo, valor adicional, marcacao de padrao. A regra mora no produto, nao no app.", badges: [] },
      { num: "2", title: "Pontos transparentes", body: "Cliente vê antes de pagar quanto vai ganhar. Reduz frustração e gamifica a decisão.", badges: [] },
      { num: "3", title: "Cross-sell pré-checkout", body: "Sugestões contextuais (água, suco, sobremesa) na sacola. Aumenta ticket médio sem ser invasivo.", badges: [] },
      { num: "4", title: "Status em tempo real", body: "WebSocket via Gateway NestJS empurra updates do operador (preparo → pronto → entregue). Sem polling.", badges: ["NestJS Gateway", "FCM fallback"] },
    ],
    diagram: [
      ["Modo (retirada/delivery)"],
      ["→ Lojas filtradas por GPS + raio"],
      ["→ Cardápio da loja"],
      ["→ Detalhe + toppings + pts"],
      ["→ Sacola + cross-sell + cupom"],
      ["→ Pagamento (PIX/cartão)"],
      ["→ Confirmação + Acompanhamento"],
    ],
  },
  {
    tag: "FLUXO · PAGAMENTO",
    title: "Métodos online\ne na loja",
    subtitle: "PIX, cartão, vale-compras, cashback ou pagamento presencial. Tudo via gateway homologado, sem dados sensíveis tocando o app.",
    slide: "06 / 11",
    accentColor: "#A8781A",
    decisions: [
      { num: "1", title: "Gateway tokeniza tudo", body: "Dados de cartão nunca passam pelo backend nem ficam no device. SDK do gateway gera token, app só guarda referência.", badges: ["Mercado Pago", "Pagar.me", "Stone"] },
      { num: "2", title: "PIX como padrão", body: "QR Code gerado pelo gateway, app faz polling até aprovação. Aprovação imediata, custo 10× menor que cartão.", badges: ["PIX"] },
      { num: "3", title: "Pagar na loja é opcional por filial", body: "Admin liga/desliga pagamento na entrega por loja. Algumas filiais aceitam maquininha de motoboy, outras so no balcao.", badges: [] },
      { num: "4", title: "Webhook fecha o ciclo", body: "Gateway notifica o backend (não o app) sobre aprovação. Pedido só é considerado pago após o webhook — protege contra fraude de UI.", badges: ["Idempotente"] },
    ],
    diagram: [
      ["Confirma sacola", "→", "Forma de pagamento"],
      ["Cashback / Vale-comp (API interna)"],
      ["Débito / Crédito / PIX (Gateway)"],
      ["Tokeniza → Autoriza → Pedido pago"],
      ["Webhook gateway → confirma backend"],
      ["Push: pedido aprovado"],
    ],
  },
  {
    tag: "FLUXO · FIDELIDADE & GAMIFICAÇÃO",
    title: "Cada pedido\nvira recompensa",
    subtitle: "Pontos, cashback, níveis, conquistas e catálogo de resgate — o que faz o cliente voltar mesmo sem cupom ativo.",
    slide: "07 / 11",
    accentColor: "#69703D",
    decisions: [
      { num: "1", title: "Pontos com multiplicador", body: "Bronze 1× · Silver 1.2× · Gold 1.5× · Platinum 2×. Janela móvel de 12 meses pra manter o nível.", badges: [] },
      { num: "2", title: "Cashback aplicável", body: "% do valor volta como saldo no app. Pode ser usado parcialmente em próximos pedidos. Inspirado em OAKOINS da OAKBERRY.", badges: [] },
      { num: "3", title: "Conquistas como ímãs", body: "Primeiro pedido · 10 pedidos · 5 dias seguidos · Provador (5 sabores). Ativam push e dão pontos extras.", badges: [] },
      { num: "4", title: "Resgate vira cupom", body: "Cliente troca pontos por cupom de resgate, não por crédito direto. Permite limite de uso, expiração e métricas claras.", badges: [] },
    ],
    diagram: [
      ["Pedido confirmado", "→", "Calcula pts × multiplicador"],
      ["Atualiza saldo / cashback"],
      ["Mudou de nível?", "→", "Push + badge desbloqueado"],
      ["Quer resgatar?", "→", "Confirma resgate"],
      ["Gera cupom REDEEM vinculado"],
      ["Aplica no checkout → débita pts"],
    ],
  },
  {
    tag: "FLUXO · CUPONS",
    title: "Pegar, ativar\ne aplicar",
    subtitle: `Cupons vêm de canais variados — campanha, clube, resgate, push. Convergem na mesma "carteira de cupons" do cliente.`,
    slide: "08 / 11",
    accentColor: "#4A8CC2",
    decisions: [
      { num: "%", title: "4 tipos suportados", body: "PERCENT (10% OFF) · FIXED (R$ 5 OFF) · FREE_PRODUCT (topping grátis) · CASHBACK (devolve % no saldo).", badges: ["PERCENT", "FIXED", "FREE_PRODUCT", "CASHBACK"] },
      { num: "E", title: "Escopo controlado", body: "Online, na loja ou ambos. Lojas específicas ou rede toda. Exclusivo do clube ou aberto. Tudo configurável no admin.", badges: [] },
      { num: "V", title: "Validação no backend", body: "Sempre validado server-side no checkout. App só sugere — backend é a fonte da verdade. Protege contra manipulação.", badges: [] },
      { num: "M", title: "Métricas por cupom", body: "Admin vê: emitidos · pegos · usados · ticket médio com cupom. Permite cortar campanhas que não convertem.", badges: [] },
    ],
    diagram: [
      ["Campanha / Clube / Resgate / Push"],
      ["→ Carteira do cliente"],
      ["Pegar cupom → status: disponível"],
      ["Checkout → sugere cupom ativo"],
      ["Backend valida (escopo, val, min)"],
      ["Aplicado → desconto → pedido pago"],
    ],
  },
  {
    tag: "FLUXO · GEOLOCALIZAÇÃO & LOJAS",
    title: "Sempre achar\na loja certa",
    subtitle: "GPS do device + PostGIS no backend resolvem ordenação por distância, raio de delivery e atalho pro mapa do sistema.",
    slide: "09 / 11",
    accentColor: "#6A5ACD",
    decisions: [
      { num: "G", title: "GPS via Capacitor", body: "Plugin oficial @capacitor/geolocation. Mesmo código no iOS e Android. Permissão pedida só quando necessária — não no splash.", badges: [] },
      { num: "P", title: "PostGIS no backend", body: "ST_Distance ordena lojas por distância real (haversine). Custo zero, performance excelente até milhares de lojas.", badges: ["PostgreSQL + PostGIS"] },
      { num: "M", title: "Mapa nativo via deep link", body: "Ver no mapa abre Apple/Google Maps via maps://. Sem chave de API, sem mensalidade — o sistema do usuario desenha.", badges: [] },
      { num: "R", title: "Raio de entrega por loja", body: "Cada loja define delivery_radius_km no admin. Endereço fora do raio é filtrado antes de mostrar — evita pedido frustrado.", badges: [] },
    ],
    diagram: [
      ["Abre Mapa/Lista"],
      ["Permissão GPS?", "→", "Capacitor Geoloc / CEP fallback"],
      ["API NestJS + PostGIS"],
      ["ST_Distance ordena por distância"],
      ["Filtro modo (Retirada / Delivery)"],
      ["Ver no mapa / Pedir aqui / Toggle"],
    ],
  },
];

// ── Architecture data ──────────────────────────────────────────────────────

const archCols = [
  {
    label: "CLIENTE · 3 CANAIS",
    title: "Frontend",
    color: "#2B0D16",
    border: "#912942",
    items: [
      { icon: "📱", name: "iOS App", sub: "Capacitor → App Store" },
      { icon: "🤖", name: "Android App", sub: "Capacitor → Play Store" },
      { icon: "🌐", name: "Web PWA", sub: "Nuxt SSR · Vercel" },
      { icon: "⚡", name: "Live Updates", sub: "OTA via Capgo · sem review Apple", highlight: true },
    ],
  },
  {
    label: "NÚCLEO · API",
    title: "NestJS + Prisma",
    color: "#1A0A3A",
    border: "#6A5ACD",
    items: [
      { icon: "🔐", name: "Auth · JWT + biometria", sub: "e-mail · Apple · Google" },
      { icon: "📦", name: "Orders", sub: "pedido · status · tracking" },
      { icon: "⭐", name: "Loyalty", sub: "pontos · cashback · níveis" },
      { icon: "🎟", name: "Coupons", sub: "motor de regras + métricas" },
      { icon: "🏪", name: "Stores", sub: "PostGIS · raio · horários" },
      { icon: "📡", name: "Queues · BullMQ", sub: "push · webhooks · jobs" },
    ],
  },
  {
    label: "DADOS & CONTEÚDO",
    title: "Storage",
    color: "#0A1A0A",
    border: "#69703D",
    items: [
      { icon: "🐘", name: "PostgreSQL 17", sub: "transações · PostGIS" },
      { icon: "⚡", name: "Redis", sub: "cache · BullMQ jobs" },
      { icon: "🖼", name: "Supabase Storage", sub: "fotos · banners" },
      { icon: "📝", name: "Nuxt Content", sub: "FAQ · termos · blog" },
      { icon: "🖥", name: "Admin web", sub: "CRUD lojas · cupons · banners" },
    ],
  },
  {
    label: "INTEGRAÇÕES EXTERNAS",
    title: "Serviços",
    color: "#1A100A",
    border: "#CF603A",
    items: [
      { icon: "💳", name: "Gateway pagamento", sub: "Mercado Pago / Pagar.me / Stone" },
      { icon: "🔔", name: "FCM push", sub: "Firebase · status pedido" },
      { icon: "📮", name: "ViaCEP", sub: "autocomplete endereço" },
      { icon: "🛵", name: "iFood / Rappi", sub: "webhook · pedidos sellers" },
      { icon: "🗺", name: "Apple/Google Maps", sub: "deep link · sem custo" },
      { icon: "📊", name: "GA4 + Mixpanel", sub: "funil · retenção" },
    ],
  },
];

// ── Page ──────────────────────────────────────────────────────────────────

export default function ProductPage() {
  const [activeFlow, setActiveFlow] = useState(0);
  const flow = flows[activeFlow];

  return (
    <div style={{ minHeight: "100vh", background: "#120608", fontFamily: F }}>

      {/* ── Nav ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        display: "flex", alignItems: "center", gap: 16,
        padding: "0 40px", height: 60,
        background: "rgba(18,6,8,0.85)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
            <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
          </svg>
          <span style={{ fontFamily: F, fontSize: 13, color: "rgba(255,255,255,0.45)", fontWeight: 600 }}>Case Study</span>
        </Link>
        <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 13 }}>/</span>
        <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>Produto</span>
      </nav>

      {/* ── Hero ── */}
      <div style={{
        padding: "80px 80px 0",
        background: "linear-gradient(145deg, #2B0D16 0%, #1A0A3A 50%, #120608 100%)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 400, height: 400, background: "radial-gradient(circle, rgba(145,41,66,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />

        <p style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: "rgba(145,41,66,0.8)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 16 }}>
          Apresentação Técnica · V1.0
        </p>
        <h1 style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: "#fff", margin: "0 0 8px", letterSpacing: "-1.5px", lineHeight: 1.05 }}>
          App de fidelidade
        </h1>
        <h1 style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: "#fff", margin: "0 0 8px", letterSpacing: "-1.5px", lineHeight: 1.05 }}>
          & pedidos —
        </h1>
        <h1 style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: "#A8781A", margin: "0 0 28px", letterSpacing: "-1.5px", lineHeight: 1.05, fontStyle: "italic" }}>
          fluxos & arquitetura
        </h1>
        <p style={{ fontFamily: F, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.5)", margin: "0 0 36px", maxWidth: 580 }}>
          Como o app conecta cliente, pedido, pagamento, fidelidade e operação da loja — em uma única jornada.
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 72 }}>
          {["Nuxt 4 + Capacitor", "iOS · Android · Web", "NestJS + PostgreSQL", "PIX · Cartão · Cashback"].map(t => (
            <div key={t} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 99, padding: "6px 14px" }}>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.65)" }}>{t}</span>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 0, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          {[
            { label: "STACK", value: "Mobile + Web + Admin · code-share total" },
            { label: "ESCOPO", value: "Sitemap · 6 fluxos críticos · arquitetura" },
          ].map(s => (
            <div key={s.label} style={{ flex: 1, padding: "20px 0 24px" }}>
              <div style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "#A8781A", letterSpacing: "1.5px", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontFamily: F, fontSize: 13, color: "rgba(255,255,255,0.45)" }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "72px 80px 0" }}>

        {/* ── Jornada do cliente ── */}
        <div style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "rgba(168,120,26,0.8)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 }}>
            JORNADA DO CLIENTE · END-TO-END
          </p>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: "#fff", margin: "0 0 12px", letterSpacing: "-0.8px" }}>
            Da descoberta ao resgate
          </h2>
          <p style={{ fontFamily: F, fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", margin: "0 0 32px", maxWidth: 560 }}>
            A jornada típica de um cliente recorrente, do primeiro download ao retorno motivado pelo programa de fidelidade.
          </p>

          {/* Journey timeline */}
          <div style={{ overflowX: "auto", paddingBottom: 16 }}>
            <div style={{ display: "flex", gap: 0, minWidth: 900 }}>
              {[
                { phase: "Descoberta", color: "#912942", steps: ["Indicação/Tráfego", "Baixa o app"] },
                { phase: "Cadastro", color: "#CF603A", steps: ["Cria conta", "ViaCEP", "Biometria"] },
                { phase: "Primeiro pedido", color: "#A8781A", steps: ["Escolhe loja", "Cardápio", "PIX", "+50 pts BEMVINDO5"] },
                { phase: "Engajamento", color: "#69703D", steps: ["Push pts", "Clube Silver", "Conquistas", "Cupons exclusivos"] },
                { phase: "Retenção", color: "#4A8CC2", steps: ["Resgate pts", "Nível Gold", "Volta sem cupom"] },
              ].map((p, pi) => (
                <div key={p.phase} style={{ flex: 1, borderLeft: pi > 0 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
                  <div style={{ padding: "12px 16px", borderBottom: `2px solid ${p.color}` }}>
                    <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: p.color, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {p.phase}
                    </span>
                  </div>
                  <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
                    {p.steps.map((s, si) => (
                      <div key={si} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: p.color, flexShrink: 0 }} />
                        <span style={{ fontFamily: F, fontSize: 12, color: "rgba(255,255,255,0.55)", lineHeight: 1.4 }}>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            {[
              { title: "Recompensa visível", body: "Toda acao retorna feedback: +19 pontos, R$ 0,90 cashback, badge desbloqueado.", tags: ["Gamificação", "CRM-driven"] },
              { title: "Atrito reduzido", body: "Endereço com ViaCEP, login social, pagamento tokenizado, biometria. Menos toques = mais conversão.", tags: ["UX prioritário"] },
              { title: "Loop de retorno", body: "Push contextual + cupons exclusivos por nível trazem o cliente de volta sem depender de mídia paga.", tags: ["FCM + segmentação"] },
            ].map(c => (
              <div key={c.title} style={{ flex: 1, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "18px 20px" }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 8 }}>{c.title}</div>
                <p style={{ fontFamily: F, fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.45)", margin: "0 0 12px" }}>{c.body}</p>
                <div style={{ display: "flex", gap: 6 }}>
                  {c.tags.map(t => <Badge key={t} label={t} color="#A8781A" />)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 6 Flows ── */}
        <div style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 }}>
            6 FLUXOS CRÍTICOS
          </p>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: "#fff", margin: "0 0 28px", letterSpacing: "-0.8px" }}>
            Decisões de design
          </h2>

          {/* Tab selector */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
            {flows.map((f, i) => (
              <button
                key={i}
                onClick={() => setActiveFlow(i)}
                style={{
                  background: activeFlow === i ? f.accentColor : "rgba(255,255,255,0.04)",
                  border: `1px solid ${activeFlow === i ? f.accentColor : "rgba(255,255,255,0.08)"}`,
                  borderRadius: 99,
                  padding: "8px 16px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: activeFlow === i ? "#fff" : "rgba(255,255,255,0.5)" }}>
                  {["Auth", "Pedido", "Pagamento", "Fidelidade", "Cupons", "Geo"][i]}
                </span>
              </button>
            ))}
          </div>

          {/* Flow panel */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {/* Left: info */}
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "28px 32px" }}>
              <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: flow.accentColor, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 12, opacity: 0.85 }}>
                {flow.tag}
              </p>
              <h3 style={{ fontFamily: F, fontWeight: 800, fontSize: 28, color: "#fff", margin: "0 0 14px", letterSpacing: "-0.5px", lineHeight: 1.15, whiteSpace: "pre-line" }}>
                {flow.title}
              </h3>
              <p style={{ fontFamily: F, fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", margin: "0 0 24px" }}>
                {flow.subtitle}
              </p>

              {/* Diagram steps */}
              <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 12, padding: "16px 20px", marginBottom: 8 }}>
                <div style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 12 }}>
                  Fluxo resumido
                </div>
                {flow.diagram.map((row, ri) => (
                  <div key={ri} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: ri < flow.diagram.length - 1 ? 8 : 0 }}>
                    {row.map((step, si) => (
                      <span key={si} style={{
                        fontFamily: step === "→" ? "monospace" : F,
                        fontSize: 12,
                        color: step === "→" ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.6)",
                        fontWeight: step === "→" ? 400 : 600,
                      }}>
                        {step}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: decisions */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {flow.decisions.map(d => (
                <DecisionCard key={d.num} num={d.num} title={d.title} body={d.body} badges={d.badges} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Architecture ── */}
        <div style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 }}>
            ARQUITETURA · INTEGRAÇÕES
          </p>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: "#fff", margin: "0 0 12px", letterSpacing: "-0.8px" }}>
            Como tudo se conecta
          </h2>
          <p style={{ fontFamily: F, fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", margin: "0 0 32px", maxWidth: 600 }}>
            Frontend único distribuído em 3 canais. Backend NestJS orquestra integrações externas. Admin web alimenta o catálogo e as campanhas.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {archCols.map(col => (
              <div key={col.label} style={{
                background: col.color,
                border: `1px solid ${col.border}44`,
                borderRadius: 16,
                padding: "20px",
                display: "flex", flexDirection: "column", gap: 0,
              }}>
                <div style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: col.border, letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: 8, opacity: 0.85 }}>
                  {col.label}
                </div>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: 18, color: "#fff", marginBottom: 16, letterSpacing: "-0.3px" }}>
                  {col.title}
                </div>
                {col.items.map((item, ii) => (
                  <div key={ii} style={{
                    padding: "11px 14px",
                    background: item.highlight ? `${col.border}22` : "rgba(255,255,255,0.05)",
                    border: `1px solid ${item.highlight ? col.border + "55" : "rgba(255,255,255,0.06)"}`,
                    borderRadius: 10,
                    marginBottom: ii < col.items.length - 1 ? 8 : 0,
                  }}>
                    <div style={{ fontFamily: F, fontWeight: 600, fontSize: 13, color: "#fff", marginBottom: 2 }}>
                      {item.icon} {item.name}
                    </div>
                    <div style={{ fontFamily: F, fontSize: 11, color: "rgba(255,255,255,0.38)" }}>
                      {item.sub}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── Next steps ── */}
        <div style={{ marginBottom: 100 }}>
          <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 }}>
            PRÓXIMOS PASSOS
          </p>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: "#fff", margin: "0 0 32px", letterSpacing: "-0.8px" }}>
            Do diagrama ao app
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { num: "1", title: "Validar fluxos", body: "Revisar cada diagrama e ajustar terminologia, modos de pagamento aceitos, regras de pontos e nível pra realidade da rede." },
              { num: "2", title: "Identidade visual", body: "Definir logo, paleta, tipografia, fotos. Aplicar sobre o UI Kit já produzido. Aprovar 3 telas-chave (Home, Detalhe, Sacola)." },
              { num: "3", title: "Backlog & MVP", body: "Quebrar em épicos no Jira/Linear, estimar sprints. Meta: MVP em 10–12 semanas com pedido de retirada + PIX + pontos básicos publicados nas stores." },
            ].map(s => (
              <div key={s.num} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "24px 26px" }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: "#A8781A", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                  <span style={{ fontFamily: F, fontWeight: 800, fontSize: 14, color: "#fff" }}>{s.num}</span>
                </div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: "#fff", marginBottom: 10 }}>{s.title}</div>
                <p style={{ fontFamily: F, fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.45)", margin: 0 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
