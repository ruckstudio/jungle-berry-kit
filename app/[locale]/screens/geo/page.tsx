import SectionPageLayout from "@/components/SectionPageLayout";
import Screen32Mapa from "@/components/screens/geo/Screen32Mapa";
import Screen33DetalheLoja from "@/components/screens/geo/Screen33DetalheLoja";

const screens = [
  {
    label: "32 · Mapa de Lojas",
    number: "32",
    title: "Mapa de Lojas",
    component: <Screen32Mapa />,
    access: "Público",
    description: "Visualização das unidades da rede em mapa embutido com pins. Ao tocar em um pin, exibe card resumo da loja com as ações disponíveis. O 'Ver no mapa' usa deep link maps:// para abrir Apple Maps ou Google Maps nativamente, sem custo de chave de API. Toggle entre vista de mapa e lista.",
  },
  {
    label: "33 · Detalhe Loja",
    number: "33",
    title: "Detalhe da Loja",
    component: <Screen33DetalheLoja />,
    access: "Público",
    description: "Página de informações completas de uma unidade: endereço, horários por dia da semana (hoje destacado), status aberta/fechada, aceite de pagamento na entrega e raio de cobertura do delivery. CTA 'Iniciar pedido aqui' inicia o fluxo de pedido com a loja pré-selecionada.",
  },
];

export default function GeoSectionPage() {
  return (
    <SectionPageLayout
      sectionNumber="32–33"
      title="Geolocalização"
      description="Funcionalidade transversal que apoia o fluxo de pedido e a descoberta de lojas. Mapa com pins, deep link nativo para Maps e detalhe completo por unidade."
      screenCount={2}
      accentColor="#4A8CC2"
      screens={screens}
    />
  );
}
