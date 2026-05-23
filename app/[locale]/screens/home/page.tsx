import SectionPageLayout from "@/components/SectionPageLayout";
import Screen07Home from "@/components/screens/home/Screen07Home";
import Screen07BHomeNewUser from "@/components/screens/home/Screen07BHomeNewUser";

const screens = [
  {
    label: "07 · Home (Silver)",
    number: "07",
    title: "Home — Usuário Silver",
    component: <Screen07Home />,
    access: "Autenticada",
    description: "Tela inicial pós-login para usuário no nível Silver. Exibe banners rotativos gerenciados pelo admin, card de nível com multiplicador 1.2× e saldo de pontos, seção de cupons ativos e atalho FAB central para iniciar pedido. Hub de engajamento — campanhas e novidades do programa de fidelidade aparecem aqui primeiro.",
  },
  {
    label: "07B · Home (New User)",
    number: "07B",
    title: "Home — Novo Usuário",
    component: <Screen07BHomeNewUser />,
    access: "Autenticada",
    description: "Variante da Home para usuários recém-cadastrados no nível Bronze. Exibe o cupom de boas-vindas BEMVINDO5 em destaque, barra de progresso até o próximo nível e CTA para completar o primeiro pedido. Estratégia de ativação — reduz o tempo até a primeira conversão.",
  },
];

export default function HomeSectionPage() {
  return (
    <SectionPageLayout
      sectionNumber="07"
      title="Tab Home"
      description="Tab principal da navegação — ponto de entrada recorrente do usuário autenticado. Banners gerenciados pelo admin, card de nível, cupons ativos e FAB para iniciar pedido."
      screenCount={2}
      accentColor="#CF603A"
      screens={screens}
    />
  );
}
