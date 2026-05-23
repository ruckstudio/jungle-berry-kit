"use client";

import { ScreenShell } from "@/components/ui";

// Onboarding
import Screen01Splash from "@/components/screens/onboarding/Screen01Splash";
import Screen02Onboarding from "@/components/screens/onboarding/Screen02Onboarding";
import Screen03Login from "@/components/screens/onboarding/Screen03Login";
import Screen04Cadastro from "@/components/screens/onboarding/Screen04Cadastro";
import Screen05RecuperarSenha from "@/components/screens/onboarding/Screen05RecuperarSenha";
import Screen06Biometria from "@/components/screens/onboarding/Screen06Biometria";

// Home
import Screen07Home from "@/components/screens/home/Screen07Home";
import Screen07BHomeNewUser from "@/components/screens/home/Screen07BHomeNewUser";

// Fluxo de Pedido
import Screen08Modo from "@/components/screens/order/Screen08Modo";
import Screen09Lojas from "@/components/screens/order/Screen09Lojas";
import Screen10Endereco from "@/components/screens/order/Screen10Endereco";
import Screen11Cardapio from "@/components/screens/order/Screen11Cardapio";
import Screen12Detalhe from "@/components/screens/order/Screen12Detalhe";
import Screen13Sacola from "@/components/screens/order/Screen13Sacola";
import Screen14Pagamento from "@/components/screens/order/Screen14Pagamento";
import Screen15Confirmacao from "@/components/screens/order/Screen15Confirmacao";
import Screen16Acompanhamento from "@/components/screens/order/Screen16Acompanhamento";
import Screen17PIX from "@/components/screens/order/Screen17PIX";

// Cupons
import Screen18Carteira from "@/components/screens/coupons/Screen18Carteira";
import Screen19Detalhe from "@/components/screens/coupons/Screen19Detalhe";

// Clube / Fidelidade
import Screen20Dashboard from "@/components/screens/loyalty/Screen20Dashboard";
import Screen21Extrato from "@/components/screens/loyalty/Screen21Extrato";
import Screen22Catalogo from "@/components/screens/loyalty/Screen22Catalogo";
import Screen23Conquistas from "@/components/screens/loyalty/Screen23Conquistas";
import Screen24CuponsExclusivos from "@/components/screens/loyalty/Screen24CuponsExclusivos";

// Perfil
import Screen25Perfil from "@/components/screens/profile/Screen25Perfil";
import Screen26DadosPessoais from "@/components/screens/profile/Screen26DadosPessoais";
import Screen27Enderecos from "@/components/screens/profile/Screen27Enderecos";
import Screen28MeusPedidos from "@/components/screens/profile/Screen28MeusPedidos";
import Screen29Notificacoes from "@/components/screens/profile/Screen29Notificacoes";
import Screen30FaleConosco from "@/components/screens/profile/Screen30FaleConosco";
import Screen31FAQ from "@/components/screens/profile/Screen31FAQ";

// Geolocalização
import Screen32Mapa from "@/components/screens/geo/Screen32Mapa";
import Screen33DetalheLoja from "@/components/screens/geo/Screen33DetalheLoja";

// Admin (rendered with BrowserChrome internally)
import Screen34Dashboard from "@/components/screens/admin/Screen34Dashboard";
import Screen35Lojas from "@/components/screens/admin/Screen35Lojas";
import Screen36Cardapio from "@/components/screens/admin/Screen36Cardapio";
import Screen37Cupons from "@/components/screens/admin/Screen37Cupons";
import Screen38Banners from "@/components/screens/admin/Screen38Banners";
import Screen39Operacao from "@/components/screens/admin/Screen39Operacao";
import Screen40Relatorios from "@/components/screens/admin/Screen40Relatorios";

const SCALE = 0.5;

function SectionLabel({ children }: { children: string }) {
  return (
    <p style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 32 }}>
      {children}
    </p>
  );
}

function MobileRow({ screens }: { screens: { label: string; component: React.ReactNode }[] }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}>
      {screens.map(({ label, component }) => (
        <ScreenShell key={label} type="mobile" scale={SCALE} label={label}>
          {component}
        </ScreenShell>
      ))}
    </div>
  );
}

export default function PreviewPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#1A0A08", display: "flex", flexDirection: "column", gap: 56, padding: "80px 60px 120px" }}>

      <div>
        <SectionLabel>01–06 · Onboarding</SectionLabel>
        <MobileRow screens={[
          { label: "01 · Splash",           component: <Screen01Splash /> },
          { label: "02 · Onboarding",       component: <Screen02Onboarding /> },
          { label: "03 · Login",            component: <Screen03Login /> },
          { label: "04 · Cadastro",         component: <Screen04Cadastro /> },
          { label: "05 · Recuperar Senha",  component: <Screen05RecuperarSenha /> },
          { label: "06 · Biometria",        component: <Screen06Biometria /> },
        ]} />
      </div>

      <div>
        <SectionLabel>07 · Home</SectionLabel>
        <MobileRow screens={[
          { label: "07 · Home (Silver)",      component: <Screen07Home /> },
          { label: "07B · Home (New User)",   component: <Screen07BHomeNewUser /> },
        ]} />
      </div>

      <div>
        <SectionLabel>08–17 · Fluxo de Pedido</SectionLabel>
        <MobileRow screens={[
          { label: "08 · Modo",            component: <Screen08Modo /> },
          { label: "09 · Lojas",           component: <Screen09Lojas /> },
          { label: "10 · Endereço",        component: <Screen10Endereco /> },
          { label: "11 · Cardápio",        component: <Screen11Cardapio /> },
          { label: "12 · Detalhe produto", component: <Screen12Detalhe /> },
          { label: "13 · Sacola",          component: <Screen13Sacola /> },
          { label: "14 · Pagamento",       component: <Screen14Pagamento /> },
          { label: "15 · Confirmação",     component: <Screen15Confirmacao /> },
          { label: "16 · Acompanhamento",  component: <Screen16Acompanhamento /> },
          { label: "17 · PIX",             component: <Screen17PIX /> },
        ]} />
      </div>

      <div>
        <SectionLabel>18–19 · Cupons</SectionLabel>
        <MobileRow screens={[
          { label: "18 · Carteira",        component: <Screen18Carteira /> },
          { label: "19 · Detalhe cupom",   component: <Screen19Detalhe /> },
        ]} />
      </div>

      <div>
        <SectionLabel>20–24 · Clube / Fidelidade</SectionLabel>
        <MobileRow screens={[
          { label: "20 · Dashboard",           component: <Screen20Dashboard /> },
          { label: "21 · Extrato",             component: <Screen21Extrato /> },
          { label: "22 · Catálogo",            component: <Screen22Catalogo /> },
          { label: "23 · Conquistas",          component: <Screen23Conquistas /> },
          { label: "24 · Cupons Exclusivos",   component: <Screen24CuponsExclusivos /> },
        ]} />
      </div>

      <div>
        <SectionLabel>25–31 · Perfil</SectionLabel>
        <MobileRow screens={[
          { label: "25 · Perfil",          component: <Screen25Perfil /> },
          { label: "26 · Dados Pessoais",  component: <Screen26DadosPessoais /> },
          { label: "27 · Endereços",       component: <Screen27Enderecos /> },
          { label: "28 · Meus Pedidos",    component: <Screen28MeusPedidos /> },
          { label: "29 · Notificações",    component: <Screen29Notificacoes /> },
          { label: "30 · Fale Conosco",    component: <Screen30FaleConosco /> },
          { label: "31 · FAQ / Termos",    component: <Screen31FAQ /> },
        ]} />
      </div>

      <div>
        <SectionLabel>32–33 · Geolocalização</SectionLabel>
        <MobileRow screens={[
          { label: "32 · Mapa de Lojas",   component: <Screen32Mapa /> },
          { label: "33 · Detalhe Loja",    component: <Screen33DetalheLoja /> },
        ]} />
      </div>

      <div>
        <SectionLabel>34–40 · Painel Admin</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <Screen34Dashboard />
          <Screen35Lojas />
          <Screen36Cardapio />
          <Screen37Cupons />
          <Screen38Banners />
          <Screen39Operacao />
          <Screen40Relatorios />
        </div>
      </div>

    </div>
  );
}
