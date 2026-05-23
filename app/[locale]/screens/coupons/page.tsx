import SectionPageLayout from "@/components/SectionPageLayout";
import Screen18Carteira from "@/components/screens/coupons/Screen18Carteira";
import Screen19Detalhe from "@/components/screens/coupons/Screen19Detalhe";

const screens = [
  {
    label: "18 · Carteira",
    number: "18",
    title: "Carteira de Cupons",
    component: <Screen18Carteira />,
    access: "Autenticada",
    description: "Listagem de todos os cupons do usuário organizada em abas: Todos / Ativos / Expirados. A origem de cada cupom é identificada por tag (campanha, clube, resgate, boas-vindas). Cupons expirados ficam visíveis na aba correspondente para referência do histórico.",
  },
  {
    label: "19 · Detalhe cupom",
    number: "19",
    title: "Detalhe do Cupom",
    component: <Screen19Detalhe />,
    access: "Autenticada",
    description: "Visão completa das regras de um cupom específico. Exibe tipo (PERCENT, FIXED, FREE_PRODUCT ou CASHBACK), valor, validade, pedido mínimo, lojas aceitas e se é exclusivo do clube. A ativação marca o cupom como 'pego' — fica disponível para aplicação no checkout.",
  },
];

export default function CouponsSectionPage() {
  return (
    <SectionPageLayout
      sectionNumber="18–19"
      title="Tab Cupons"
      description="Carteira unificada de cupons de todas as origens: campanha, clube, resgate, boas-vindas, indicação. Tags de origem e visualização completa de regras por cupom."
      screenCount={2}
      accentColor="#69703D"
      screens={screens}
    />
  );
}
