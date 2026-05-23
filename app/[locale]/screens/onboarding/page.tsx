import SectionPageLayout from "@/components/SectionPageLayout";
import Screen01Splash from "@/components/screens/onboarding/Screen01Splash";
import Screen02Onboarding from "@/components/screens/onboarding/Screen02Onboarding";
import Screen03Login from "@/components/screens/onboarding/Screen03Login";
import Screen04Cadastro from "@/components/screens/onboarding/Screen04Cadastro";
import Screen05RecuperarSenha from "@/components/screens/onboarding/Screen05RecuperarSenha";
import Screen06Biometria from "@/components/screens/onboarding/Screen06Biometria";

const screens = [
  {
    label: "01 · Splash",
    number: "01",
    title: "Splash",
    component: <Screen01Splash />,
    access: "Público",
    description: "Tela de carregamento exibida na abertura do app. Apresenta o logo centralizado com animação de entrada. Dura o tempo necessário para inicializar o estado da sessão e verificar se o usuário já tem token salvo no Keychain/Keystore. Redireciona para Home autenticada (token válido) ou Onboarding (primeira vez).",
  },
  {
    label: "02 · Onboarding",
    number: "02",
    title: "Onboarding",
    component: <Screen02Onboarding />,
    access: "Público",
    description: `Carrossel de slides apresentando os principais benefícios do app — pedido fácil, programa de pontos, cashback e cupons. Exibido apenas na primeira instalação. Botão "Pular" disponível em todos os slides e "Começar" no último.`,
  },
  {
    label: "03 · Login",
    number: "03",
    title: "Login",
    component: <Screen03Login />,
    access: "Público",
    description: "Tela central de autenticação com três métodos: e-mail + senha, Sign in with Apple (obrigatório no iOS) e Google OAuth. Links para Cadastro e Recuperar Senha. Após autenticação bem-sucedida, o JWT é salvo no Keychain (iOS) ou Keystore (Android).",
  },
  {
    label: "04 · Cadastro",
    number: "04",
    title: "Cadastro",
    component: <Screen04Cadastro />,
    access: "Público",
    description: "Formulário de criação de conta. Coleta nome, CPF (com validação), telefone e CEP — ao digitar o CEP, a API ViaCEP preenche rua, bairro e cidade automaticamente. Após submissão, o backend valida o CPF, cria o usuário, credita 50 pontos iniciais e disponibiliza o cupom de boas-vindas BEMVINDO5.",
  },
  {
    label: "05 · Recuperar Senha",
    number: "05",
    title: "Recuperar Senha",
    component: <Screen05RecuperarSenha />,
    access: "Público",
    description: "Fluxo de redefinição de senha em dois passos. No primeiro, o usuário informa o e-mail cadastrado e recebe um link ou código. No segundo, define a nova senha. Totalmente desacoplado do login social.",
  },
  {
    label: "06 · Biometria",
    number: "06",
    title: "Ativar Biometria",
    component: <Screen06Biometria />,
    access: "Autenticada",
    description: "Modal exibido uma única vez após o primeiro login bem-sucedido. Solicita permissão para habilitar Face ID ou Touch ID nas próximas aberturas. Usa o plugin Capacitor Biometric. O token JWT é armazenado no Keychain/Keystore e lido nas sessões seguintes sem necessidade de digitar senha.",
  },
];

export default function OnboardingPage() {
  return (
    <SectionPageLayout
      sectionNumber="01–06"
      title="Onboarding & Autenticação"
      description="Área pública — ponto de entrada do app antes de qualquer autenticação. Splash, carrossel de benefícios, login com três métodos, cadastro com autocomplete ViaCEP, recuperação de senha e ativação de biometria."
      screenCount={6}
      accentColor="#912942"
      screens={screens}
    />
  );
}
