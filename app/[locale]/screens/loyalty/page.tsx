import SectionPageLayout from "@/components/SectionPageLayout";
import Screen20Dashboard from "@/components/screens/loyalty/Screen20Dashboard";
import Screen21Extrato from "@/components/screens/loyalty/Screen21Extrato";
import Screen22Catalogo from "@/components/screens/loyalty/Screen22Catalogo";
import Screen23Conquistas from "@/components/screens/loyalty/Screen23Conquistas";
import Screen24CuponsExclusivos from "@/components/screens/loyalty/Screen24CuponsExclusivos";

const screens = [
  {
    label: "20 · Dashboard",
    number: "20",
    title: "Dashboard do Clube",
    component: <Screen20Dashboard />,
    access: "Autenticada",
    description: "Visão geral do status do cliente no programa de fidelidade. Exibe nível atual com multiplicador de pontos (Bronze 1×, Silver 1.2×, Gold 1.5×, Platinum 2×), saldo de pontos, saldo de cashback e barra de progresso até o próximo nível. Janela de apuração de 12 meses móveis.",
  },
  {
    label: "21 · Extrato",
    number: "21",
    title: "Extrato de Pontos",
    component: <Screen21Extrato />,
    access: "Autenticada",
    description: "Histórico completo de transações do programa de fidelidade. Cada linha exibe o tipo (EARN ou REDEEM), o valor em pontos, a origem (pedido, resgate, boas-vindas, conquista) e a data. Permite ao cliente rastrear todo o ciclo de pontos.",
  },
  {
    label: "22 · Catálogo",
    number: "22",
    title: "Catálogo de Resgate",
    component: <Screen22Catalogo />,
    access: "Autenticada",
    description: "Prêmios disponíveis para troca de pontos. Para cada item, o sistema mostra se o usuário tem pontos suficientes ou quanto falta para resgatar. O resgate gera um cupom vinculado ao usuário (type=REDEEM), não um crédito direto — permite controle de validade e métricas claras.",
  },
  {
    label: "23 · Conquistas",
    number: "23",
    title: "Conquistas",
    component: <Screen23Conquistas />,
    access: "Autenticada",
    description: "Galeria de badges do programa de gamificação. Conquistas desbloqueadas em destaque; as em progresso mostram a barra de avanço. Cada conquista concluída gera push de notificação e pontos extras. Exemplos: Primeiro pedido, 10 pedidos, 5 dias seguidos, Provador (5 sabores diferentes).",
  },
  {
    label: "24 · Cupons Exclusivos",
    number: "24",
    title: "Cupons Exclusivos do Clube",
    component: <Screen24CuponsExclusivos />,
    access: "Autenticada",
    description: "Ofertas disponíveis apenas para o nível atual do cliente. Reforça o valor do programa ao mostrar benefícios concretos de subir de nível. Um cliente Silver vê as ofertas Silver e uma prévia bloqueada das ofertas Gold para estimular o avanço.",
  },
];

export default function LoyaltySectionPage() {
  return (
    <SectionPageLayout
      sectionNumber="20–24"
      title="Tab Clube"
      description="Central do programa de fidelidade. Pontos, cashback, níveis Bronze → Silver → Gold → Platinum, conquistas gamificadas e cupons exclusivos por nível."
      screenCount={5}
      accentColor="#A8781A"
      screens={screens}
    />
  );
}
