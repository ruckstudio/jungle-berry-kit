
// ─────────────────────────────────────────────────────────────
// Jungle Berry — Screen Components
// Brand: açaí loyalty & ordering app (BR)
// Colors: dark/medium/light açaí · sol · floresta · terra
// Font: Plus Jakarta Sans
// ─────────────────────────────────────────────────────────────

// Official Jungle Berry palette — Brandbook 2026
const C = {
  darkAcai:    '#2B0D16',  // dark açaí
  medAcai:     '#511927',  // medium açaí
  lightAcai:   '#912942',  // light açaí
  sol:         '#F4E6C6',  // sol (warm cream)
  floresta:    '#69703D',  // floresta (olive green)
  terra:       '#CF603A',  // terra (terracotta)

  purpleDeep:  '#2B0D16',
  purpleMid:   '#511927',
  purpleLight: '#F5E0E6',
  purplePale:  '#FAF5EE',

  amber:       '#CF603A',  // terra — CTAs & FAB
  amberLight:  '#F4E6C6',  // sol — pill bg
  amberMid:    '#E8C8A0',

  green:       '#69703D',  // floresta
  greenLight:  '#E8EDD4',

  textPrimary: '#2B0D16',
  textSecond:  '#7A4050',
  textMuted:   '#BFA8A0',

  bg:          '#FAF5EE',
  surface:     '#FFFFFF',
  border:      '#EDE0D0',

  bronze:      '#CD7F32',
  silver:      '#9B9EA8',
  gold:        '#D4A017',
};

const F = "'Plus Jakarta Sans', system-ui, sans-serif";

// ─── SVG Icons (Tabler-style outline, 24px) ──────────────────
const icons = {
  home: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12H3l9-9 9 9h-2"/>
      <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>
      <path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/>
    </svg>
  ),
  coupon: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 15l6-6"/>
      <circle cx="9.5" cy="9.5" r="0.5" fill="currentColor"/>
      <circle cx="14.5" cy="14.5" r="0.5" fill="currentColor"/>
      <path d="M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 0 0 2v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1a1 1 0 0 0 0-2z"/>
    </svg>
  ),
  bag: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  star: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>
    </svg>
  ),
  user: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
  ),
  bell: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  ),
  arrowLeft: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5"/>
      <path d="M12 19l-7-7 7-7"/>
    </svg>
  ),
  plus: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M12 5v14M5 12h14"/>
    </svg>
  ),
  check: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  ),
  chevronRight: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6"/>
    </svg>
  ),
  target: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  gift: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 12 20 22 4 22 4 12"/>
      <rect x="2" y="7" width="20" height="5"/>
      <line x1="12" y1="22" x2="12" y2="7"/>
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
    </svg>
  ),
  lock: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2"/>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
    </svg>
  ),
  mapPin: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  chevronDown: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M6 9l6 6 6-6"/>
    </svg>
  ),
};

// ─── Image Placeholders ───────────────────────────────────────
const AcaiBowlHero = ({ height = 240 }) => (
  <div style={{
    width: '100%', height,
    background: `repeating-linear-gradient(
      -45deg,
      #F4E6C6 0px, #F4E6C6 12px,
      #EDD8B4 12px, #EDD8B4 24px
    )`,
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', gap: 8,
    position: 'relative', overflow: 'hidden',
  }}>
    <div style={{
      width: 90, height: 90,
      background: 'radial-gradient(circle at 40% 40%, #912942, #511927)',
      borderRadius: '50%', opacity: 0.25,
      position: 'absolute',
    }}/>
    <span style={{ fontFamily: 'monospace', fontSize: 11, color: C.textSecond, letterSpacing: 1, zIndex: 1 }}>
      foto do produto
    </span>
    <span style={{ fontFamily: 'monospace', fontSize: 10, color: C.textMuted, zIndex: 1 }}>
      açaí bowl · 800×600
    </span>
  </div>
);

const ProductThumb = () => (
  <div style={{
    width: '100%', height: 108,
    background: `repeating-linear-gradient(
      -45deg,
      #F4E6C6 0px, #F4E6C6 8px,
      #EDD8B4 8px, #EDD8B4 16px
    )`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    borderRadius: '12px 12px 0 0',
  }}>
    <span style={{ fontFamily: 'monospace', fontSize: 9, color: C.textMuted }}>foto</span>
  </div>
);

// ─── Shared: Status Bar ───────────────────────────────────────
const AppStatusBar = ({ light = false }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '14px 24px 10px',
    background: 'transparent',
    position: 'relative', zIndex: 20,
  }}>
    <span style={{
      fontFamily: F, fontWeight: 700, fontSize: 15.5,
      color: light ? '#fff' : C.textPrimary,
    }}>9:41</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {/* Signal bars */}
      <svg width="18" height="12" viewBox="0 0 18 12" fill={light ? '#fff' : C.textPrimary}>
        <rect x="0" y="7" width="3" height="5" rx="0.8"/>
        <rect x="4.5" y="4.5" width="3" height="7.5" rx="0.8"/>
        <rect x="9" y="2" width="3" height="10" rx="0.8"/>
        <rect x="13.5" y="0" width="3" height="12" rx="0.8"/>
      </svg>
      {/* WiFi */}
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke={light ? '#fff' : C.textPrimary} strokeWidth="1.5" strokeLinecap="round">
        <path d="M8 9.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" fill={light ? '#fff' : C.textPrimary} stroke="none"/>
        <path d="M4.5 7C5.6 5.8 6.7 5.2 8 5.2S10.4 5.8 11.5 7"/>
        <path d="M1.5 4.5C3.2 2.7 5.5 1.5 8 1.5S12.8 2.7 14.5 4.5"/>
      </svg>
      {/* Battery */}
      <svg width="26" height="12" viewBox="0 0 26 12">
        <rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke={light ? '#fff' : C.textPrimary} strokeOpacity="0.4" fill="none"/>
        <rect x="2" y="2" width="18" height="8" rx="1.5" fill={light ? '#fff' : C.textPrimary}/>
        <path d="M24 4v4c.9-.4 1.5-1.1 1.5-2S24.9 4.4 24 4Z" fill={light ? '#fff' : C.textPrimary} opacity="0.4"/>
      </svg>
    </div>
  </div>
);

// ─── Shared: Bottom Tab Bar ───────────────────────────────────
const BottomTab = ({ active }) => {
  const tabs = [
    { id: 'home', icon: icons.home, label: 'Home' },
    { id: 'cupons', icon: icons.coupon, label: 'Cupons' },
    { id: 'pedido', icon: icons.bag, label: 'Pedido', fab: true },
    { id: 'clube', icon: icons.star, label: 'Clube' },
    { id: 'perfil', icon: icons.user, label: 'Perfil' },
  ];

  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: C.surface, borderTop: `1px solid ${C.border}`,
      paddingBottom: 28, // safe area
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      zIndex: 100,
    }}>
      {tabs.map(tab => {
        const isActive = tab.id === active;
        if (tab.fab) {
          return (
            <div key={tab.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: -22 }}>
              <div style={{
                width: 56, height: 56,
                background: `linear-gradient(145deg, #F7B731, ${C.amber})`,
                borderRadius: 18,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
                boxShadow: `0 8px 24px rgba(245,166,35,0.45)`,
              }}>
                {icons.bag}
              </div>
              <span style={{
                fontFamily: F, fontSize: 10, fontWeight: 600, color: C.amber,
                marginTop: 4,
              }}>Pedido</span>
            </div>
          );
        }
        return (
          <div key={tab.id} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            paddingTop: 10, gap: 3,
            color: isActive ? C.purpleMid : C.textMuted,
          }}>
            {tab.icon}
            <span style={{ fontFamily: F, fontSize: 10, fontWeight: isActive ? 700 : 500 }}>
              {tab.label}
            </span>
            {isActive && (
              <div style={{ width: 4, height: 4, borderRadius: '50%', background: C.purpleMid, marginTop: -2 }} />
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─── Progress Bar ─────────────────────────────────────────────
const ProgressBar = ({ value, color = C.amber, bg = C.amberLight, height = 6, radius = 99 }) => (
  <div style={{ width: '100%', height, background: bg, borderRadius: radius, overflow: 'hidden' }}>
    <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: radius, transition: 'width 0.4s ease' }} />
  </div>
);

// ─── Tier Badge ───────────────────────────────────────────────
const TierBadge = ({ tier, size = 28 }) => {
  const cfg = {
    Bronze: { bg: '#CD7F32', label: 'B' },
    Silver: { bg: '#9B9EA8', label: 'S' },
    Gold:   { bg: '#D4A017', label: 'G' },
  };
  const t = cfg[tier] || cfg.Bronze;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `radial-gradient(circle at 35% 30%, ${t.bg}dd, ${t.bg})`,
      border: `2px solid ${t.bg}66`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: `0 2px 8px ${t.bg}55`,
    }}>
      <span style={{ fontFamily: F, fontWeight: 800, fontSize: size * 0.38, color: '#fff' }}>{t.label}</span>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// SCREEN 1 — HOME
// ═══════════════════════════════════════════════════════════════
function HomeScreen({ tweaks = {} }) {
  const { primaryColor = C.purpleMid } = tweaks;

  const products = [
    { name: 'Tigela Tradicional', price: 'R$ 24,90', tag: 'Mais pedido' },
    { name: 'Tigela Premium', price: 'R$ 32,90', tag: null },
    { name: 'Tigela XL', price: 'R$ 42,90', tag: 'Novo' },
    { name: 'Smoothie Açaí', price: 'R$ 18,90', tag: null },
  ];

  return (
    <div style={{
      width: 390, height: 844, background: C.bg,
      fontFamily: F, position: 'relative', overflow: 'hidden',
    }}>
      {/* Status Bar */}
      <AppStatusBar />

      {/* Scrollable content */}
      <div style={{
        position: 'absolute', top: 0, bottom: 83, left: 0, right: 0,
        overflowY: 'auto', paddingTop: 42,
      }}>
        {/* Top Bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 20px 16px',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: C.textPrimary, whiteSpace: 'nowrap' }}>
                Jungle Berry
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
              <span style={{ color: C.textSecond }}>{icons.mapPin}</span>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 500, color: C.textSecond }}>Pinheiros, SP</span>
              <span style={{ color: C.textSecond }}>{icons.chevronDown}</span>
            </div>
          </div>
          <div style={{
            width: 40, height: 40, borderRadius: 12, background: C.surface,
            border: `1px solid ${C.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: C.textPrimary, position: 'relative',
          }}>
            {icons.bell}
            <div style={{
              position: 'absolute', top: 8, right: 8,
              width: 8, height: 8, borderRadius: '50%',
              background: '#E53935', border: `2px solid ${C.bg}`,
            }}/>
          </div>
        </div>

        {/* Hero Banner */}
        <div style={{ padding: '0 20px 20px' }}>
          <div style={{
            background: 'linear-gradient(130deg, #A83352 0%, #912942 100%)',
            borderRadius: 20, padding: '20px 20px',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* Decorative circles */}
            <div style={{
              position: 'absolute', right: -20, top: -30,
              width: 120, height: 120, borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)',
            }}/>
            <div style={{
              position: 'absolute', right: 30, bottom: -40,
              width: 80, height: 80, borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
            }}/>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                background: 'rgba(255,255,255,0.3)', borderRadius: 99,
                padding: '3px 10px', marginBottom: 8,
              }}>
                <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: 'rgba(244,230,198,0.9)' }}>OFERTA DO DIA</span>
              </div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: '#F4E6C6', lineHeight: 1.2 }}>
                Ganhe 2× pontos<br/>hoje!
              </div>
              <div style={{ fontFamily: F, fontSize: 13, color: 'rgba(244,230,198,0.8)', marginTop: 6, fontWeight: 500 }}>
                Válido até meia-noite • Todos os pedidos
              </div>
              <div style={{
                marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(0,0,0,0.12)', borderRadius: 99, padding: '7px 14px',
              }}>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#F4E6C6' }}>Ver oferta</span>
                <span style={{ color: '#F4E6C6' }}>{icons.chevronRight}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Seu Clube */}
        <div style={{ padding: '0 20px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary }}>Seu clube</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: primaryColor }}>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: primaryColor }}>Ver detalhes</span>
              <span style={{ color: primaryColor }}>{icons.chevronRight}</span>
            </div>
          </div>
          <div style={{
            background: C.surface, borderRadius: 16, padding: '14px 16px',
            border: `1px solid ${C.border}`,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <TierBadge tier="Bronze" size={44} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15, color: C.textPrimary }}>Bronze</span>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: primaryColor }}>420 pts</span>
              </div>
              <div style={{ margin: '6px 0 4px' }}>
                <ProgressBar value={42} color={C.amber} bg={C.amberLight} height={6} />
              </div>
              <span style={{ fontFamily: F, fontSize: 11, color: C.textSecond }}>
                Faltam 580 pts para <strong style={{ color: C.textPrimary }}>Silver</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Cardápio */}
        <div style={{ paddingBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', marginBottom: 12 }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary }}>Cardápio</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: primaryColor }}>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: primaryColor }}>Ver tudo</span>
              <span style={{ color: primaryColor }}>{icons.chevronRight}</span>
            </div>
          </div>

          {/* Horizontal scroll of product cards */}
          <div style={{
            display: 'flex', gap: 12, overflowX: 'auto',
            padding: '0 20px 4px',
            scrollbarWidth: 'none',
          }}>
            {products.map((p, i) => (
              <div key={i} style={{
                minWidth: 150, borderRadius: 16,
                background: C.surface, border: `1px solid ${C.border}`,
                overflow: 'hidden', flexShrink: 0,
              }}>
                {/* Product thumb */}
                <div style={{ position: 'relative' }}>
                  <ProductThumb />
                  {p.tag && (
                    <div style={{
                      position: 'absolute', top: 8, left: 8,
                      background: p.tag === 'Novo' ? primaryColor : C.green,
                      borderRadius: 99, padding: '2px 8px',
                    }}>
                      <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: '#fff' }}>{p.tag}</span>
                    </div>
                  )}
                </div>
                {/* Info */}
                <div style={{ padding: '10px 12px 12px' }}>
                  <div style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: C.textPrimary, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: F, fontSize: 14, fontWeight: 800, color: C.textPrimary }}>{p.price}</span>
                    <div style={{
                      width: 30, height: 30, borderRadius: 10,
                      background: C.amber, display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      color: '#F4E6C6', boxShadow: '0 3px 10px rgba(207,96,58,0.4)',
                    }}>
                      {icons.plus}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom spacer for tab bar */}
        <div style={{ height: 100 }} />
      </div>

      {/* Bottom Tab Bar */}
      <BottomTab active="home" />

    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// SCREEN 2 — PRODUCT DETAIL
// ═══════════════════════════════════════════════════════════════
function ProductDetailScreen({ tweaks = {} }) {
  const { primaryColor = C.purpleMid } = tweaks;
  const [checked, setChecked] = React.useState({ granola: true, leite: true });

  const toggleCheck = (id) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));

  const toppings = [
    { id: 'granola',   label: 'Granola',           price: null   },
    { id: 'leite',     label: 'Leite condensado',  price: '+R$ 2,00' },
    { id: 'banana',    label: 'Banana',             price: null   },
    { id: 'morango',   label: 'Morango',            price: '+R$ 3,00' },
    { id: 'mel',       label: 'Mel',               price: '+R$ 2,00' },
  ];

  return (
    <div style={{
      width: 390, height: 844, background: C.surface,
      fontFamily: F, position: 'relative', overflow: 'hidden',
    }}>
      {/* Status bar */}
      <AppStatusBar />

      {/* Scrollable content */}
      <div style={{
        position: 'absolute', top: 42, bottom: 86, left: 0, right: 0,
        overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '12px 20px 14px',
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            border: `1.5px solid ${C.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: C.textPrimary, background: C.surface, flexShrink: 0,
          }}>
            {icons.arrowLeft}
          </div>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: 17, color: C.textPrimary }}>
            Personalizar pedido
          </span>
        </div>

        {/* Hero image */}
        <AcaiBowlHero height={230} />

        {/* Product info */}
        <div style={{ padding: '18px 20px 16px', background: C.surface }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.textPrimary, lineHeight: 1.25 }}>
              Tigela Premium
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.textPrimary }}>R$ 32,90</div>
            </div>
          </div>
          <div style={{ fontFamily: F, fontSize: 13, color: C.textSecond, marginTop: 6, lineHeight: 1.5 }}>
            Açaí 300ml · cremoso e refrescante
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 8, background: C.bg }} />

        {/* Toppings section */}
        <div style={{ padding: '18px 20px', background: C.surface }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary }}>Toppings</span>
            <div style={{
              background: C.purpleLight, borderRadius: 99, padding: '3px 10px',
            }}>
              <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: primaryColor }}>Escolha até 3</span>
            </div>
          </div>
          <div style={{ fontFamily: F, fontSize: 12, color: C.textSecond, marginBottom: 14 }}>
            2 de 3 selecionados
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {toppings.map((t, i) => {
              const isChecked = !!checked[t.id];
              return (
                <div key={t.id} onClick={() => toggleCheck(t.id)} style={{
                  display: 'flex', alignItems: 'center',
                  padding: '13px 0',
                  borderBottom: i < toppings.length - 1 ? `1px solid ${C.border}` : 'none',
                  cursor: 'pointer',
                }}>
                  {/* Circular checkbox */}
                  <div style={{
                    width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                    background: isChecked ? primaryColor : 'transparent',
                    border: `2px solid ${isChecked ? primaryColor : C.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginRight: 14, transition: 'all 0.15s ease',
                  }}>
                    {isChecked && <span style={{ color: '#fff' }}>{icons.check}</span>}
                  </div>
                  <span style={{ flex: 1, fontFamily: F, fontSize: 15, fontWeight: 500, color: C.textPrimary }}>
                    {t.label}
                  </span>
                  {t.price && (
                    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: C.textSecond }}>
                      {t.price}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Loyalty nudge */}
        <div style={{ padding: '4px 20px 24px', background: C.surface }}>
          <div style={{
            background: C.amberLight,
            borderRadius: 12, padding: '10px 14px',
            display: 'flex', alignItems: 'center', gap: 8,
            border: `1px solid ${C.amberMid}`,
          }}>
            <div style={{ color: C.terra || '#CF603A' }}>{icons.target}</div>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#511927' }}>
              +12 pontos neste pedido
            </span>
            <div style={{ flex: 1 }} />
            <span style={{ fontFamily: F, fontSize: 11, fontWeight: 500, color: C.textSecond }}>2× hoje</span>
          </div>
        </div>

        <div style={{ height: 10 }} />
      </div>

      {/* Sticky CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: C.surface, borderTop: `1px solid ${C.border}`,
        padding: '12px 20px 30px',
      }}>
        <div style={{
          background: `linear-gradient(145deg, #D97050, ${C.amber})`,
          borderRadius: 16, padding: '16px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          boxShadow: '0 8px 24px rgba(207,96,58,0.35)',
          cursor: 'pointer',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: '#F4E6C6' }}>
              Adicionar à sacola
            </span>
            <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(244,230,198,0.4)' }} />
            <span style={{ fontFamily: F, fontWeight: 800, fontSize: 16, color: '#F4E6C6' }}>R$ 32,90</span>
          </div>
        </div>
      </div>

    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// SCREEN 3 — CLUBE (Loyalty Dashboard)
// ═══════════════════════════════════════════════════════════════
function ClubeScreen({ tweaks = {} }) {
  const { primaryColor = C.purpleMid } = tweaks;

  const conquistas = [
    { label: 'Primeiro pedido', icon: '🛒', locked: false },
    { label: '10 pedidos',      icon: '🏆', locked: false },
    { label: '5 dias seguidos', icon: '🔥', locked: true  },
    { label: 'Provador',        icon: '🧪', locked: true  },
  ];

  const premios = [
    { name: 'Açaí Grátis',     pts: 300, emoji: '🍇' },
    { name: 'Topping Extra',   pts: 150, emoji: '🍓' },
    { name: 'Desconto 10%',    pts: 200, emoji: '💸' },
    { name: 'Frete Grátis',    pts: 100, emoji: '🚚' },
  ];

  return (
    <div style={{
      width: 390, height: 844, background: C.bg,
      fontFamily: F, position: 'relative', overflow: 'hidden',
    }}>
      {/* Status bar */}
      <AppStatusBar />

      {/* Scrollable */}
      <div style={{
        position: 'absolute', top: 42, bottom: 83, left: 0, right: 0,
        overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{ padding: '14px 20px 20px' }}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 24, color: C.textPrimary }}>Meu Clube</div>
          <div style={{ fontFamily: F, fontSize: 13, fontWeight: 500, color: C.textSecond, marginTop: 2 }}>Temporada 2025</div>
        </div>

        {/* Tier Card */}
        <div style={{ padding: '0 20px 20px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #2B0D16 0%, #511927 60%, #912942 100%)',
            borderRadius: 20, padding: '22px 20px 20px',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* Deco shapes */}
            <div style={{ position: 'absolute', top: -30, right: -30, width: 130, height: 130, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }}/>
            <div style={{ position: 'absolute', bottom: -40, right: 20, width: 90, height: 90, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }}/>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, position: 'relative', zIndex: 1 }}>
              <div>
                <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>Nível atual</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: F, fontWeight: 800, fontSize: 26, color: '#fff' }}>Silver</span>
                  <span style={{ fontSize: 22 }}>🥈</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 2 }}>Saldo cashback</div>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: 20, color: C.amber }}>R$ 4,50</div>
              </div>
            </div>

            {/* Points */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 10 }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 32, color: '#fff' }}>1.240</span>
                <span style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>pts</span>
              </div>
              <div style={{ marginBottom: 6 }}>
                <ProgressBar value={62} color={C.amber} bg="rgba(255,255,255,0.15)" height={7} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Silver 1.000 pts</span>
                <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>Faltam 760 pts para 🥇 Gold</span>
              </div>
            </div>
          </div>
        </div>

        {/* Conquistas */}
        <div style={{ padding: '0 20px 20px' }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary, marginBottom: 14 }}>Conquistas</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {conquistas.map((c, i) => (
              <div key={i} style={{
                background: C.surface, borderRadius: 14, padding: '14px 12px',
                border: `1px solid ${c.locked ? C.border : C.purpleLight}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                opacity: c.locked ? 0.55 : 1,
                filter: c.locked ? 'grayscale(0.7)' : 'none',
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: c.locked ? C.bg : C.purpleLight,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, border: c.locked ? `1.5px dashed ${C.border}` : 'none',
                }}>
                  {c.locked ? <span style={{ color: C.textMuted }}>{icons.lock}</span> : c.icon}
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: C.textPrimary, lineHeight: 1.3 }}>{c.label}</div>
                  <div style={{ fontFamily: F, fontSize: 10, fontWeight: 500, color: c.locked ? C.textMuted : C.green, marginTop: 2 }}>
                    {c.locked ? 'Bloqueado' : 'Concluído ✓'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resgatar Prêmios */}
        <div style={{ paddingBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', marginBottom: 12 }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: C.textPrimary }}>Resgatar prêmios</span>
            <div style={{ display: 'flex', alignItems: 'center', color: primaryColor }}>
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: primaryColor }}>Ver tudo</span>
              <span style={{ color: primaryColor }}>{icons.chevronRight}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 20px 4px', scrollbarWidth: 'none' }}>
            {premios.map((p, i) => (
              <div key={i} style={{
                minWidth: 130, background: C.surface, borderRadius: 14,
                border: `1px solid ${C.border}`, overflow: 'hidden', flexShrink: 0,
              }}>
                <div style={{
                  background: C.purpleLight, height: 64,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28,
                }}>{p.emoji}</div>
                <div style={{ padding: '10px 12px 12px' }}>
                  <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: C.textPrimary, marginBottom: 5 }}>{p.name}</div>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 3,
                    background: C.purpleLight, borderRadius: 99, padding: '3px 8px',
                  }}>
                    <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: primaryColor }}>{p.pts} pts</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 16 }} />
      </div>

      {/* Bottom Tab Bar */}
      <BottomTab active="clube" />

    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// SCREEN 0 — SPLASH / INTRO
// ═══════════════════════════════════════════════════════════════
function SplashScreen({ tweaks = {} }) {
  return (
    <div style={{
      width: 390, height: 844,
      fontFamily: F, position: 'relative', overflow: 'hidden',
      background: '#C41F5A',
    }}>
      {/* Full-bleed brand illustration */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(uploads/pasted-1779454718695-0.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'left center',
      }} />

      {/* Bottom gradient for CTA legibility */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, transparent 40%, rgba(30,5,18,0.72) 100%)',
      }} />

      {/* Status bar (dark text — light bg at top) */}
      <div style={{
        position: 'relative', zIndex: 30,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 24px 10px',
      }}>
        <span style={{ fontFamily: F, fontWeight: 700, fontSize: 15.5, color: '#2C0F1E' }}>9:41</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="18" height="12" viewBox="0 0 18 12" fill="#2C0F1E">
            <rect x="0" y="7" width="3" height="5" rx="0.8"/>
            <rect x="4.5" y="4.5" width="3" height="7.5" rx="0.8"/>
            <rect x="9" y="2" width="3" height="10" rx="0.8"/>
            <rect x="13.5" y="0" width="3" height="12" rx="0.8"/>
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="#2C0F1E" strokeWidth="1.5" strokeLinecap="round">
            <path d="M8 9.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" fill="#2C0F1E" stroke="none"/>
            <path d="M4.5 7C5.6 5.8 6.7 5.2 8 5.2S10.4 5.8 11.5 7"/>
            <path d="M1.5 4.5C3.2 2.7 5.5 1.5 8 1.5S12.8 2.7 14.5 4.5"/>
          </svg>
          <svg width="26" height="12" viewBox="0 0 26 12">
            <rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="#2C0F1E" strokeOpacity="0.4" fill="none"/>
            <rect x="2" y="2" width="18" height="8" rx="1.5" fill="#2C0F1E"/>
            <path d="M24 4v4c.9-.4 1.5-1.1 1.5-2S24.9 4.4 24 4Z" fill="#2C0F1E" opacity="0.4"/>
          </svg>
        </div>
      </div>

      {/* Logo card — white box, sharp corners, centered */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -58%)',
        zIndex: 20,
        background: '#FFFFFF',
        padding: '28px 36px 24px',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center',
        minWidth: 190,
      }}>
        {/* Brand name */}
        <div style={{
          fontFamily: F,
          fontWeight: 800,
          fontSize: 42,
          lineHeight: 1.0,
          color: '#5C1A3C',
          textAlign: 'center',
          letterSpacing: -0.5,
        }}>
          <span>Jungle</span>
          <sup style={{
            fontSize: 16,
            fontWeight: 700,
            verticalAlign: 'super',
            lineHeight: 0,
            marginLeft: 1,
          }}>®</sup>
          <br />
          <span>Berry</span>
        </div>

        {/* Spacer line */}
        <div style={{
          width: '100%',
          height: 1,
          background: '#F0D8E4',
          margin: '14px 0 12px',
        }} />

        {/* Tagline */}
        <div style={{
          fontFamily: F,
          fontWeight: 600,
          fontSize: 10,
          color: '#5C1A3C',
          letterSpacing: 3.5,
          textTransform: 'uppercase',
        }}>Made in Brazil</div>
      </div>

      {/* Bottom CTA area */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        zIndex: 20,
        padding: '0 28px 48px',
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        {/* Primary CTA */}
        <div style={{
          background: 'linear-gradient(145deg, #D97050, #CF603A)',
          borderRadius: 16,
          padding: '17px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 28px rgba(207,96,58,0.45)',
          cursor: 'pointer',
        }}>
          <span style={{
            fontFamily: F, fontWeight: 800, fontSize: 16,
            color: '#F4E6C6', letterSpacing: 0.2,
          }}>Começar agora</span>
        </div>

        {/* Secondary link */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
        }}>
          <span style={{ fontFamily: F, fontSize: 14, color: 'rgba(255,255,255,0.7)', fontWeight: 400 }}>
            Já tenho uma conta
          </span>
          <span style={{
            fontFamily: F, fontSize: 14, fontWeight: 800,
            color: '#FFFFFF',
          }}>Entrar</span>
        </div>
      </div>
    </div>
  );
}

// Export all to window
Object.assign(window, { SplashScreen, HomeScreen, ProductDetailScreen, ClubeScreen });
