import SectionPageLayout from "@/components/SectionPageLayout";
import Screen25Perfil from "@/components/screens/profile/Screen25Perfil";
import Screen26DadosPessoais from "@/components/screens/profile/Screen26DadosPessoais";
import Screen27Enderecos from "@/components/screens/profile/Screen27Enderecos";
import Screen28MeusPedidos from "@/components/screens/profile/Screen28MeusPedidos";
import Screen29Notificacoes from "@/components/screens/profile/Screen29Notificacoes";
import Screen30FaleConosco from "@/components/screens/profile/Screen30FaleConosco";
import Screen31FAQ from "@/components/screens/profile/Screen31FAQ";

const screens = [
  {
    label: "25 · Perfil",
    number: "25",
    title: "Perfil Principal",
    component: <Screen25Perfil />,
    access: "Autenticada",
    description: "Hub de acesso a todas as configurações e informações pessoais. Exibe foto (ou iniciais), nome, nível no clube e atalhos para as subseções. Mostra saldo de pontos e cashback. Contém o botão de logout.",
  },
  {
    label: "26 · Dados Pessoais",
    number: "26",
    title: "Dados Pessoais",
    component: <Screen26DadosPessoais />,
    access: "Autenticada",
    description: "Edição das informações cadastrais: nome, e-mail, telefone e CPF (campo bloqueado). Gerenciamento de métodos de login vinculados (Apple conectado, Google disponível). Troca de senha e botão de salvar com feedback visual de confirmação.",
  },
  {
    label: "27 · Endereços",
    number: "27",
    title: "Endereços",
    component: <Screen27Enderecos />,
    access: "Autenticada",
    description: "Lista de endereços salvos pelo usuário para entregas. O endereço padrão fica destacado com borda roxa. Ações por endereço: Editar, Excluir e Definir como padrão. Formulário de novo endereço com autocomplete ViaCEP aparece ao digitar o CEP.",
  },
  {
    label: "28 · Meus Pedidos",
    number: "28",
    title: "Meus Pedidos",
    component: <Screen28MeusPedidos />,
    access: "Autenticada",
    description: "Histórico completo de pedidos com filtro por status (em andamento / concluídos / cancelados). Cada card exibe loja, data, valor, modo e status. Botão 'Pedir de novo' recarrega os itens na sacola com feedback visual de confirmação.",
  },
  {
    label: "29 · Notificações",
    number: "29",
    title: "Notificações",
    component: <Screen29Notificacoes />,
    access: "Autenticada",
    description: "Preferências granulares de push notifications por categoria: status do pedido, ofertas e cupons, novidades do clube, indicações e bônus. O usuário controla o que quer receber sem precisar desabilitar tudo pelo sistema operacional.",
  },
  {
    label: "30 · Fale Conosco",
    number: "30",
    title: "Fale Conosco",
    component: <Screen30FaleConosco />,
    access: "Autenticada",
    description: "Canal de suporte ao cliente com seleção de assunto por chips (pedido em andamento, cupom, conta, outro), campo de mensagem livre, anexo de foto opcional e CTA para WhatsApp Business. Contexto do pedido pré-preenchido automaticamente ao selecionar assunto relacionado.",
  },
  {
    label: "31 · FAQ / Termos",
    number: "31",
    title: "FAQ / Termos / Política",
    component: <Screen31FAQ />,
    access: "Público",
    description: "Conteúdo institucional com três abas: FAQ com busca e accordion, Termos de Uso e Política de Privacidade. A grande vantagem é que o conteúdo pode ser atualizado (inclusive textos jurídicos) sem necessidade de publicar nova versão nas stores.",
  },
];

export default function ProfileSectionPage() {
  return (
    <SectionPageLayout
      sectionNumber="25–31"
      title="Tab Perfil"
      description="Configurações, histórico e suporte do cliente. Dados pessoais, endereços com autocomplete, histórico de pedidos, notificações granulares, suporte via WhatsApp e FAQ atualizável sem nova versão nas stores."
      screenCount={7}
      accentColor="#912942"
      screens={screens}
    />
  );
}
