import SectionPageLayout from "@/components/SectionPageLayout";
import Screen34Dashboard from "@/components/screens/admin/Screen34Dashboard";
import Screen35Lojas from "@/components/screens/admin/Screen35Lojas";
import Screen36Cardapio from "@/components/screens/admin/Screen36Cardapio";
import Screen37Cupons from "@/components/screens/admin/Screen37Cupons";
import Screen38Banners from "@/components/screens/admin/Screen38Banners";
import Screen39Operacao from "@/components/screens/admin/Screen39Operacao";
import Screen40Relatorios from "@/components/screens/admin/Screen40Relatorios";

const screens = [
  {
    label: "34 · Dashboard",
    number: "34",
    title: "Dashboard Operacional",
    component: <Screen34Dashboard />,
    type: "admin" as const,
    access: "Admin",
    description: "Visão macro do dia para gestores. KPIs de pedidos, faturamento, ticket médio e novos clientes. Lista de pedidos em andamento por loja, alertas de operação (loja offline, estoque baixo) e gráfico de volume por hora com pico destacado.",
  },
  {
    label: "35 · Lojas",
    number: "35",
    title: "Gestão de Lojas",
    component: <Screen35Lojas />,
    type: "admin" as const,
    access: "Admin",
    description: "CRUD completo de filiais com configurações independentes: raio de entrega, horários de funcionamento, aceite de pagamento na entrega e status ativo/inativo. Painel lateral de edição com slider de raio, toggles e campos de coordenadas GPS.",
  },
  {
    label: "36 · Cardápio",
    number: "36",
    title: "Gestão de Cardápio",
    component: <Screen36Cardapio />,
    type: "admin" as const,
    access: "Admin",
    description: "Criação e edição de categorias, produtos e grupos de toppings. Cada produto pode ter regras independentes de toppings (mínimo, máximo, valor adicional por opção). Fotos enviadas via Supabase Storage. Disponibilidade configurável por loja.",
  },
  {
    label: "37 · Cupons",
    number: "37",
    title: "Gestão de Cupons",
    component: <Screen37Cupons />,
    type: "admin" as const,
    access: "Admin",
    description: "Criação e monitoramento de campanhas de cupons com quatro tipos: PERCENT, FIXED, FREE_PRODUCT e CASHBACK. Escopo configurável por loja, nível do clube e canal (online/presencial/ambos). Métricas de uso em tempo real: emitidos, pegos, usados, ticket médio com cupom.",
  },
  {
    label: "38 · Banners",
    number: "38",
    title: "Gestão de Banners",
    component: <Screen38Banners />,
    type: "admin" as const,
    access: "Admin",
    description: "Upload e agendamento dos banners exibidos na Home do app. Cada banner pode ser vinculado a um cupom, produto ou categoria para direcionar o clique do usuário. Suporte a múltiplos banners com ordenação drag-and-drop e agendamento por data.",
  },
  {
    label: "39 · Operação",
    number: "39",
    title: "Operação de Pedidos",
    component: <Screen39Operacao />,
    type: "admin" as const,
    access: "Admin",
    description: "Fila de pedidos em tempo real por loja. O operador atualiza o status de cada pedido — a mudança é empurrada via WebSocket NestJS Gateway diretamente para o app do cliente. É o elo que fecha o ciclo de acompanhamento. Pedidos atrasados destacados em vermelho.",
  },
  {
    label: "40 · Relatórios",
    number: "40",
    title: "Relatórios & Fidelidade",
    component: <Screen40Relatorios />,
    type: "admin" as const,
    access: "Admin",
    description: "Painel analítico do programa de fidelidade e desempenho das campanhas. Distribuição de clientes por nível, volume de pontos emitidos vs. resgatados por período, ranking de cupons por taxa de conversão e lista de clientes próximos de subir de nível para campanhas de ativação.",
  },
];

export default function AdminSectionPage() {
  return (
    <SectionPageLayout
      sectionNumber="34–40"
      title="Painel Admin"
      description="Interface web para operadores e gestores da rede. Alimenta o catálogo, gerencia campanhas e opera os pedidos em tempo real via WebSocket."
      screenCount={7}
      accentColor="#69703D"
      screens={screens}
      scale={0.38}
    />
  );
}
