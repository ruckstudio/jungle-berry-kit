import SectionPageLayout from "@/components/SectionPageLayout";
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

const screens = [
  {
    label: "08 · Modo",
    number: "08",
    title: "Seleção de Modo",
    component: <Screen08Modo />,
    access: "Público",
    description: "Primeira etapa do fluxo de pedido. O usuário escolhe entre Retirada na loja ou Delivery. A escolha define o filtro na listagem de lojas — retirada mostra todas abertas; delivery mostra apenas as que atendem o endereço do usuário dentro do raio configurado.",
  },
  {
    label: "09 · Lojas",
    number: "09",
    title: "Lista de Lojas",
    component: <Screen09Lojas />,
    access: "Público",
    description: "Lista de unidades ordenadas por distância usando ST_Distance (PostGIS + haversine) com base na localização GPS via @capacitor/geolocation. Se o usuário negou a permissão, exibe campo de busca por CEP. No modo Delivery, filtra apenas lojas com delivery_radius_km que inclui o endereço informado.",
  },
  {
    label: "10 · Endereço",
    number: "10",
    title: "Endereço de Entrega",
    component: <Screen10Endereco />,
    access: "Autenticada",
    description: "Exibida apenas no modo Delivery. Permite selecionar um endereço salvo ou cadastrar um novo com autocomplete ViaCEP. O backend valida se o endereço está dentro do raio de entrega da loja selecionada antes de avançar.",
  },
  {
    label: "11 · Cardápio",
    number: "11",
    title: "Cardápio",
    component: <Screen11Cardapio />,
    access: "Público",
    description: "Lista de categorias e produtos da loja selecionada. Visível sem login para não criar barreira de descoberta, mas ao tentar adicionar ao carrinho, exige autenticação. Dados carregados da loja específica — cada filial pode ter cardápio próprio.",
  },
  {
    label: "12 · Detalhe produto",
    number: "12",
    title: "Detalhe do Produto",
    component: <Screen12Detalhe />,
    access: "Autenticada",
    description: "Tela de customização do item. Exibe foto em destaque, descrição completa e grupos de toppings com suas regras (min/max de seleções, valor adicional por topping). O cliente vê antes de adicionar quantos pontos vai ganhar com aquele item.",
  },
  {
    label: "13 · Sacola",
    number: "13",
    title: "Sacola",
    component: <Screen13Sacola />,
    access: "Autenticada",
    description: "Resumo de todos os itens adicionados. Persiste entre sessões (armazenada no backend). Exibe sugestões contextuais de cross-sell para aumentar o ticket médio. Campo para inserir cupom de desconto com validação imediata.",
  },
  {
    label: "14 · Pagamento",
    number: "14",
    title: "Pagamento",
    component: <Screen14Pagamento />,
    access: "Autenticada",
    description: "Seleção do método de pagamento. Cartões passam pelo SDK do gateway (Mercado Pago / Pagar.me), que tokeniza os dados sem que toquem o backend. Saldo de cashback e vale-compras debitados via API interna. Pagar na loja exibida apenas se a filial tiver esse modo habilitado.",
  },
  {
    label: "15 · Confirmação",
    number: "15",
    title: "Confirmação do Pedido",
    component: <Screen15Confirmacao />,
    access: "Autenticada",
    description: `Tela de sucesso pós-pagamento. Exibe número do pedido, pontos creditados com feedback visual "+X pontos", resumo do que foi pedido e estimativa de tempo. O pedido só é confirmado após o webhook do gateway notificar o backend — protegendo contra fraudes de UI.`,
  },
  {
    label: "16 · Acompanhamento",
    number: "16",
    title: "Acompanhamento em Tempo Real",
    component: <Screen16Acompanhamento />,
    access: "Autenticada",
    description: "Tracking do pedido em andamento via WebSocket (NestJS Gateway) empurrado pelo operador no painel admin. Em caso de queda do WebSocket, FCM push funciona como fallback. Estados: Recebido → Em preparo → Pronto → Entregue/Retirado.",
  },
  {
    label: "17 · PIX",
    number: "17",
    title: "PIX — QR Code",
    component: <Screen17PIX />,
    access: "Autenticada",
    description: "Tela específica para pagamento via PIX. O QR Code é gerado pelo gateway e o app faz polling até receber a confirmação. Após aprovação, redireciona automaticamente para a tela de Confirmação do Pedido. Timer de validade do QR Code exibido em contagem regressiva.",
  },
];

export default function OrderSectionPage() {
  return (
    <SectionPageLayout
      sectionNumber="08–17"
      title="Fluxo de Pedido"
      description="Caminho crítico do app — 7 etapas lineares com retorno possível em qualquer ponto. Sacola persiste entre sessões (armazenada no backend, não apenas local)."
      screenCount={10}
      accentColor="#D97050"
      screens={screens}
    />
  );
}
