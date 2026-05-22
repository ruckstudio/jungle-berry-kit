# Relatório de Telas — Açaí App
**Versão:** 1.0  
**Base:** Apresentação Técnica — Fluxos & Arquitetura  
**Stack:** Nuxt 4 + Capacitor · NestJS + PostgreSQL · PIX · Cartão · Cashback  
**Total de telas:** 40 · 12 públicas · 21 autenticadas · 7 admin

---

## Sumário

1. [Onboarding & Autenticação](#1-onboarding--autenticação) — telas 01–06
2. [Tab Home](#2-tab-home) — tela 07
3. [Fluxo de Pedido](#3-fluxo-de-pedido) — telas 08–17
4. [Tab Cupons](#4-tab-cupons) — telas 18–19
5. [Tab Clube (Fidelidade)](#5-tab-clube-fidelidade) — telas 20–24
6. [Tab Perfil](#6-tab-perfil) — telas 25–31
7. [Geolocalização](#7-geolocalização) — telas 32–33
8. [Painel Admin (web)](#8-painel-admin-web) — telas 34–40

---

## 1. Onboarding & Autenticação

> Área pública. Ponto de entrada do app antes de qualquer autenticação.

---

### 01 · Splash
**Acesso:** Público  
**Descrição:** Tela de carregamento exibida na abertura do app. Apresenta o logo centralizado com animação de entrada. Dura o tempo necessário para inicializar o estado da sessão e verificar se o usuário já tem token salvo no Keychain/Keystore. Redireciona para Home autenticada (token válido) ou Onboarding (primeira vez).

**Elementos:**
- Logo do app centralizado
- Animação de entrada (fade ou scale)
- Fundo na cor primária da marca

---

### 02 · Onboarding
**Acesso:** Público  
**Descrição:** Carrossel de 3 a 4 slides apresentando os principais benefícios do app — pedido fácil, programa de pontos, cashback e cupons. Exibido apenas na primeira instalação. Botão "Pular" disponível em todos os slides e "Começar" no último.

**Elementos:**
- Ilustração ou imagem por slide
- Título e subtítulo descritivo
- Indicador de progresso (dots)
- Botão "Pular" (topo direito)
- Botão "Próximo" / "Começar" (último slide)

---

### 03 · Login
**Acesso:** Público  
**Descrição:** Tela central de autenticação. Oferece três métodos: e-mail + senha, Sign in with Apple (obrigatório no iOS quando há outros métodos sociais, por regra da App Store) e Google OAuth. Links para Cadastro e Recuperar Senha. Após autenticação bem-sucedida, o JWT é salvo no Keychain (iOS) ou Keystore (Android).

**Elementos:**
- Campo e-mail
- Campo senha (com toggle mostrar/ocultar)
- Botão "Entrar"
- Botão "Sign in with Apple"
- Botão "Entrar com Google"
- Link "Esqueci minha senha"
- Link "Criar conta"

---

### 04 · Cadastro
**Acesso:** Público  
**Descrição:** Formulário de criação de conta. Coleta nome, CPF (com validação), telefone e CEP — ao digitar o CEP, a API ViaCEP preenche rua, bairro e cidade automaticamente. Após submissão, o backend valida o CPF, cria o usuário, credita 50 pontos iniciais e disponibiliza o cupom de boas-vindas BEMVINDO5.

**Elementos:**
- Campo nome completo
- Campo CPF (com máscara e validação)
- Campo telefone (com máscara)
- Campo e-mail
- Campo senha + confirmação
- Campo CEP com autocomplete ViaCEP
- Campos rua, bairro, cidade (preenchidos automaticamente)
- Checkbox aceite de Termos e Política
- Botão "Criar conta"

---

### 05 · Recuperar Senha
**Acesso:** Público  
**Descrição:** Fluxo de redefinição de senha em dois passos. No primeiro, o usuário informa o e-mail cadastrado e recebe um link ou código. No segundo, define a nova senha. Totalmente desacoplado do login social.

**Elementos:**
- Campo e-mail
- Botão "Enviar link de recuperação"
- (Segundo passo) Campo nova senha + confirmação
- Botão "Redefinir senha"
- Link "Voltar ao login"

---

### 06 · Ativar Biometria
**Acesso:** Autenticada  
**Descrição:** Modal ou tela exibida uma única vez após o primeiro login bem-sucedido. Solicita ao usuário permissão para habilitar Face ID ou Touch ID nas próximas aberturas. Usa o plugin Capacitor Biometric. O token JWT é armazenado no Keychain/Keystore e lido nas sessões seguintes sem necessidade de digitar senha.

**Elementos:**
- Ícone de biometria (Face ID / digital)
- Título e explicação do benefício
- Botão "Ativar agora"
- Botão "Agora não"

---

## 2. Tab Home

> Tab principal da navegação. Ponto de entrada recorrente do usuário autenticado.

---

### 07 · Home
**Acesso:** Autenticada  
**Descrição:** Tela inicial pós-login. Exibe banner(s) de destaque gerenciados pelo admin, atalho rápido para iniciar pedido, cupons ativos do usuário e eventuais promoções da semana. É o hub de engajamento — campanhas e novidades do programa de fidelidade aparecem aqui primeiro.

**Elementos:**
- Header com saudação e nome do usuário
- Banner(s) rotativos gerenciados pelo admin
- Card de resumo do nível e pontos do Clube
- Seção "Seus cupons ativos" (até 3, com link para ver todos)
- Botão FAB central "Fazer pedido" (padrão Méqui/OAKBERRY)
- Seção de destaques do cardápio ou novidades

---

## 3. Fluxo de Pedido

> Caminho crítico do app. 7 etapas lineares com retorno possível em qualquer ponto. Sacola persiste entre sessões.

---

### 08 · Seleção de Modo
**Acesso:** Público (preview) / Autenticado (checkout)  
**Descrição:** Primeira etapa do fluxo de pedido. O usuário escolhe entre Retirada na loja ou Delivery. A escolha define o filtro aplicado na listagem de lojas da etapa seguinte — retirada mostra todas as lojas abertas; delivery mostra apenas as que atendem o endereço do usuário dentro do raio configurado.

**Elementos:**
- Card "Retirada" com ícone de loja
- Card "Delivery" com ícone de entrega
- Indicador de passo (1/7)

---

### 09 · Lista de Lojas
**Acesso:** Público  
**Descrição:** Lista de unidades ordenadas por distância usando ST_Distance (PostGIS + haversine) com base na localização GPS obtida via `@capacitor/geolocation`. Se o usuário negou a permissão de GPS, exibe campo de busca por CEP ou cidade. No modo Delivery, filtra apenas lojas com `delivery_radius_km` que inclui o endereço informado.

**Elementos:**
- Campo de busca por CEP/cidade (fallback sem GPS)
- Lista de lojas: nome, endereço, distância, horário e status (aberta/fechada)
- Botão "Ver no mapa" (abre deep link maps:// sem custo de API)
- Botão "Pedir aqui" por loja
- Toggle mapa/lista

---

### 10 · Endereço de Entrega
**Acesso:** Autenticada  
**Descrição:** Exibida apenas no modo Delivery. Permite selecionar um endereço salvo ou cadastrar um novo com autocomplete ViaCEP. O backend valida se o endereço está dentro do raio de entrega da loja selecionada antes de avançar.

**Elementos:**
- Lista de endereços salvos do usuário
- Botão "Adicionar novo endereço"
- Formulário de novo endereço com autocomplete CEP
- Botão "Usar este endereço"

---

### 11 · Cardápio
**Acesso:** Público (preview sem checkout)  
**Descrição:** Lista de categorias e produtos da loja selecionada. Visível sem login para não criar barreira de descoberta, mas ao tentar adicionar ao carrinho, exige autenticação. Dados carregados da loja específica — cada filial pode ter cardápio próprio.

**Elementos:**
- Barra de categorias (scroll horizontal)
- Grid ou lista de produtos: foto, nome, descrição curta e preço
- Indicador de pontos a ganhar por produto
- Barra de busca por nome de produto

---

### 12 · Detalhe do Produto
**Acesso:** Autenticada  
**Descrição:** Tela de customização do item. Exibe foto em destaque, descrição completa e os grupos de toppings com suas regras (mínimo e máximo de seleções por grupo, valor adicional por topping, marcação de opção "padrão"). O cliente vê antes de adicionar quantos pontos vai ganhar com aquele item.

**Elementos:**
- Foto do produto (fullscreen ou destaque)
- Nome, descrição e preço base
- Grupos de toppings com regras min/max
- Indicação de pontos a ganhar
- Contador de quantidade
- Botão "Adicionar à sacola" com valor total

---

### 13 · Sacola
**Acesso:** Autenticada  
**Descrição:** Resumo de todos os itens adicionados. Persiste entre sessões (não se perde ao fechar o app). Exibe sugestões contextuais de cross-sell (água, suco, sobremesa) para aumentar o ticket médio. Campo para inserir cupom de desconto com validação imediata.

**Elementos:**
- Lista de itens com quantidade, customizações e subtotal
- Seção "Adicionar mais" (cross-sell contextual)
- Campo de cupom com botão "Aplicar"
- Resumo: subtotal, desconto, taxa de entrega (se delivery), total
- Pontos que serão creditados após o pedido
- Botão "Ir para pagamento"

---

### 14 · Pagamento
**Acesso:** Autenticada  
**Descrição:** Seleção do método de pagamento. Todos os métodos que envolvem cartão passam pelo SDK do gateway (Mercado Pago, Pagar.me ou Stone), que tokeniza os dados sem que eles toquem o backend ou o device. O saldo de cashback e vale-compras é debitado via API interna. A opção "Pagar na loja/entrega" é exibida apenas se a filial selecionada tiver esse modo habilitado pelo admin.

**Elementos:**
- Opção PIX (padrão recomendado)
- Opção Cartão de crédito (tokenizado via SDK)
- Opção Cartão de débito (tokenizado via SDK)
- Opção Vale-compras (saldo interno)
- Opção Cashback (saldo interno, uso parcial permitido)
- Opção Pagar na loja/entrega (condicional por filial)
- Resumo do valor a pagar
- Botão "Confirmar pagamento"

---

### 15 · Confirmação do Pedido
**Acesso:** Autenticada  
**Descrição:** Tela de sucesso pós-pagamento. Exibe o número do pedido gerado, os pontos creditados (com feedback visual "+X pontos"), resumo do que foi pedido e estimativa de tempo. O pedido só é considerado confirmado após o webhook do gateway notificar o backend — protegendo contra fraudes de UI.

**Elementos:**
- Ícone de sucesso
- Número do pedido
- Feedback de pontos creditados ("+19 pontos")
- Resumo do pedido (itens, loja, modo, valor pago)
- Estimativa de tempo
- Botão "Acompanhar pedido"

---

### 16 · Acompanhamento em Tempo Real
**Acesso:** Autenticada  
**Descrição:** Tela de tracking do pedido em andamento. Recebe atualizações via WebSocket (NestJS Gateway) empurradas pelo operador no painel admin. Em caso de queda do WebSocket, o FCM push funciona como fallback. Estados: Recebido → Em preparo → Pronto → Entregue/Retirado.

**Elementos:**
- Indicador de status com etapas visuais
- Nome da loja e modo (retirada/delivery)
- Estimativa de tempo atualizada
- Mapa ou instrução de retirada (dependendo do modo)
- Botão "Fale conosco" para suporte ao pedido

---

### 17 · PIX — QR Code
**Acesso:** Autenticada  
**Descrição:** Tela específica exibida quando o usuário escolhe PIX como forma de pagamento. O QR Code é gerado pelo gateway e o app faz polling até receber a confirmação. Após aprovação, redireciona automaticamente para a tela de Confirmação do Pedido.

**Elementos:**
- QR Code em destaque
- Código PIX copia-e-cola
- Timer de validade do QR Code
- Indicador de aguardando pagamento (polling)
- Botão "Cancelar" / "Escolher outro método"

---

## 4. Tab Cupons

> Carteira unificada de cupons de todas as origens: campanha, clube, resgate, boas-vindas, indicação.

---

### 18 · Carteira de Cupons
**Acesso:** Autenticada  
**Descrição:** Listagem de todos os cupons do usuário organizada em abas. A origem de cada cupom é identificada por tag (campanha, clube, resgate, boas-vindas). Cupons expirados ficam visíveis na aba correspondente para referência do histórico.

**Elementos:**
- Abas: Todos / Ativos / Expirados
- Card por cupom: código, tipo, valor, validade e tag de origem
- Indicador de lojas onde é válido
- Botão "Ver detalhes"

---

### 19 · Detalhe do Cupom
**Acesso:** Autenticada  
**Descrição:** Visão completa das regras de um cupom específico. Exibe tipo (PERCENT, FIXED, FREE_PRODUCT ou CASHBACK), valor, validade, pedido mínimo, lojas aceitas e se é exclusivo do clube. A ativação marca o cupom como "pego" — ele fica disponível para aplicação no checkout.

**Elementos:**
- Código do cupom em destaque
- Tipo e valor do desconto
- Validade e pedido mínimo
- Lojas onde é válido
- Regras de uso (exclusivo clube, online/presencial)
- Botão "Pegar cupom" ou indicação "Já ativo"

---

## 5. Tab Clube (Fidelidade)

> Central do programa de fidelidade. Pontos, cashback, níveis Bronze → Silver → Gold → Platinum e conquistas.

---

### 20 · Dashboard do Clube
**Acesso:** Autenticada  
**Descrição:** Visão geral do status do cliente no programa de fidelidade. Exibe nível atual com multiplicador de pontos (Bronze 1x, Silver 1.2x, Gold 1.5x, Platinum 2x), saldo de pontos, saldo de cashback e barra de progresso até o próximo nível. A janela de apuração é de 12 meses móveis.

**Elementos:**
- Card de nível atual com multiplicador
- Saldo de pontos total
- Saldo de cashback disponível
- Barra de progresso para o próximo nível
- Conquistas recentes (mini cards)
- Atalhos para Extrato e Catálogo

---

### 21 · Extrato de Pontos
**Acesso:** Autenticada  
**Descrição:** Histórico completo de transações do programa de fidelidade. Cada linha exibe o tipo (EARN ou REDEEM), o valor em pontos, a origem (pedido, resgate, boas-vindas, conquista) e a data. Permite ao cliente rastrear todo o ciclo de pontos.

**Elementos:**
- Filtro por período (7 dias, 30 dias, tudo)
- Filtro por tipo (ganhos / usados)
- Lista de transações: ícone tipo, descrição, pontos (+/-), data
- Saldo atual no topo

---

### 22 · Catálogo de Resgate
**Acesso:** Autenticada  
**Descrição:** Prêmios disponíveis para troca de pontos. Para cada item, o sistema mostra se o usuário tem pontos suficientes ou quanto falta para resgatar. O resgate gera um cupom vinculado ao usuário (type=REDEEM), não um crédito direto — o que permite controle de validade, limite de uso e métricas claras.

**Elementos:**
- Grid de prêmios: foto, nome, pontos necessários
- Indicador "Você tem X pontos · faltam Y"
- Botão "Resgatar" (habilitado apenas se tiver saldo suficiente)
- Modal de confirmação antes de debitar pontos

---

### 23 · Conquistas
**Acesso:** Autenticada  
**Descrição:** Galeria de badges do programa de gamificação. Conquistas desbloqueadas ficam em destaque; as em progresso mostram a barra de avanço. Cada conquista concluída gera push de notificação e pontos extras. Exemplos: Primeiro pedido, 10 pedidos, 5 dias seguidos, Provador (5 sabores diferentes).

**Elementos:**
- Grid de badges: ícone, nome, descrição
- Barra de progresso para conquistas em andamento
- Indicação de pontos extras por conquista
- Data de desbloqueio nas conquistas concluídas

---

### 24 · Cupons Exclusivos do Clube
**Acesso:** Autenticada  
**Descrição:** Ofertas disponíveis apenas para o nível atual do cliente. Reforça o valor do programa ao mostrar benefícios concretos de subir de nível. Um cliente Silver vê as ofertas Silver e uma prévia (bloqueada) das ofertas Gold para estimular o avanço.

**Elementos:**
- Cupons ativos para o nível atual
- Seção "Desbloqueie com o nível Gold" (prévia bloqueada)
- Contador regressivo de validade por cupom

---

## 6. Tab Perfil

> Configurações, histórico e suporte do cliente.

---

### 25 · Perfil Principal
**Acesso:** Autenticada  
**Descrição:** Hub de acesso a todas as configurações e informações pessoais. Exibe foto (ou iniciais), nome, nível no clube e atalhos para as subseções. Contém também o botão de logout.

**Elementos:**
- Avatar / iniciais do usuário
- Nome e nível atual no clube
- Menu: Dados pessoais, Endereços, Meus pedidos, Notificações, Fale conosco, FAQ/Termos
- Botão "Sair"

---

### 26 · Dados Pessoais
**Acesso:** Autenticada  
**Descrição:** Edição das informações cadastrais: nome, e-mail, telefone e CPF. Gerenciamento de métodos de login vinculados (Apple, Google). Troca de senha disponível para contas com login por e-mail.

**Elementos:**
- Campos editáveis: nome, e-mail, telefone, CPF
- Seção "Logins vinculados" (Apple, Google — vincular/desvincular)
- Botão "Alterar senha" (apenas login e-mail)
- Botão "Salvar alterações"

---

### 27 · Endereços
**Acesso:** Autenticada  
**Descrição:** Lista de endereços salvos pelo usuário para entregas. O endereço padrão fica destacado. Permite adicionar novos endereços com autocomplete ViaCEP, editar ou excluir existentes.

**Elementos:**
- Lista de endereços: rua, número, bairro, cidade, complemento
- Badge "Padrão" no endereço principal
- Botão "Definir como padrão"
- Botão "Editar" / "Excluir" por endereço
- Botão "+ Adicionar endereço"
- Formulário de novo endereço com autocomplete CEP

---

### 28 · Meus Pedidos
**Acesso:** Autenticada  
**Descrição:** Histórico completo de pedidos do usuário. Cada item exibe loja, data, valor, modo (retirada/delivery) e status final. Permite visualizar o detalhe do pedido e repetir o pedido com um toque — recarrega os itens na sacola.

**Elementos:**
- Lista de pedidos: loja, data, valor, status
- Botão "Ver detalhes" por pedido
- Botão "Pedir de novo" (reabre sacola com os mesmos itens)
- Filtro por status (em andamento / concluídos / cancelados)

---

### 29 · Notificações
**Acesso:** Autenticada  
**Descrição:** Preferências granulares de push notifications por categoria. O usuário controla o que quer receber sem precisar desabilitar tudo pelo sistema operacional.

**Elementos:**
- Toggle "Status do pedido" (push em cada atualização)
- Toggle "Ofertas e cupons"
- Toggle "Novidades do Clube"
- Toggle "Indicações e bônus"
- Informação sobre como gerenciar permissão no SO

---

### 30 · Fale Conosco
**Acesso:** Autenticada  
**Descrição:** Canal de suporte ao cliente. Pode ser implementado como formulário simples, chat in-app ou deep link para WhatsApp Business da franquia. Contexto do último pedido pré-preenchido para agilizar o atendimento.

**Elementos:**
- Seleção de assunto (pedido, cupom, conta, outro)
- Campo de mensagem
- Anexar foto (opcional)
- Botão "Enviar" ou link direto para WhatsApp

---

### 31 · FAQ / Termos / Política
**Acesso:** Público  
**Descrição:** Conteúdo institucional servido via Nuxt Content em webview interna. A grande vantagem é que o conteúdo pode ser atualizado (inclusive textos jurídicos) sem necessidade de publicar uma nova versão do app nas stores. Abre dentro do app com header de navegação e botão de fechar.

**Elementos:**
- Header com título da página e botão fechar
- Conteúdo renderizado em markdown (Nuxt Content)
- Busca interna (FAQ)
- Link compartilhar (opcional)

---

## 7. Geolocalização

> Funcionalidade transversal que apoia o fluxo de pedido e a descoberta de lojas.

---

### 32 · Mapa de Lojas
**Acesso:** Público  
**Descrição:** Visualização das unidades da rede em mapa embutido com pins. Ao clicar em um pin, exibe card resumo da loja com as ações disponíveis. O "Ver no mapa" usa deep link `maps://` para abrir Apple Maps ou Google Maps nativamente, sem custo de chave de API.

**Elementos:**
- Mapa com pins das unidades
- Card de loja ao tocar no pin: nome, endereço, distância
- Botão "Ver no mapa" (deep link nativo)
- Botão "Pedir aqui"
- Toggle mapa/lista

---

### 33 · Detalhe da Loja
**Acesso:** Público  
**Descrição:** Página de informações completas de uma unidade. Exibe endereço completo, horários de funcionamento por dia da semana, telefone, se aceita pagamento na entrega e raio de cobertura do delivery. Ponto de entrada para iniciar o fluxo de pedido com a loja pré-selecionada.

**Elementos:**
- Nome e foto da loja
- Endereço completo com link para mapa
- Horários por dia da semana
- Status: aberta agora / fecha às HH:MM
- Aceita pagamento na entrega (sim/não)
- Raio de entrega (km)
- Botão "Iniciar pedido"

---

## 8. Painel Admin (web)

> Interface web para operadores e gestores da rede. Alimenta o catálogo, gerencia campanhas e opera os pedidos em tempo real.

---

### 34 · Dashboard Operacional
**Acesso:** Admin  
**Descrição:** Visão macro do dia para gestores. Exibe pedidos em andamento, faturamento do dia por loja, alertas de lojas com problemas (offline, sem estoque) e métricas de desempenho do programa de fidelidade.

**Elementos:**
- KPIs: pedidos do dia, faturamento, ticket médio, novos clientes
- Lista de pedidos em andamento por loja
- Alertas de operação
- Gráfico de volume de pedidos por hora

---

### 35 · Gestão de Lojas
**Acesso:** Admin  
**Descrição:** CRUD completo de filiais. Cada loja tem configurações independentes de raio de entrega, horários de funcionamento, aceite de pagamento na entrega e status ativo/inativo. Alterações refletem imediatamente no app via API.

**Elementos:**
- Lista de lojas com status (ativa/inativa)
- Formulário: nome, CNPJ, endereço, coordenadas GPS
- Configuração de horários por dia da semana
- Toggle "Aceita pagamento na entrega"
- Campo `delivery_radius_km`
- Toggle ativo/inativo

---

### 36 · Gestão de Cardápio
**Acesso:** Admin  
**Descrição:** Criação e edição de categorias, produtos e grupos de toppings. Cada produto pode ter regras independentes de toppings (mínimo, máximo, valor adicional por opção). Fotos são enviadas via Supabase Storage. Disponibilidade pode ser configurada por loja ou para toda a rede.

**Elementos:**
- Árvore: categorias → produtos → toppings
- Formulário de produto: nome, descrição, preço, foto, categoria
- Configuração de grupos de toppings: min, max, valor adicional
- Toggle disponível/indisponível por loja
- Upload de foto (Supabase Storage)

---

### 37 · Gestão de Cupons
**Acesso:** Admin  
**Descrição:** Criação e monitoramento de campanhas de cupons. Suporta quatro tipos: PERCENT (% de desconto), FIXED (valor fixo), FREE_PRODUCT (produto/topping grátis) e CASHBACK (devolve % no saldo). Escopo configurável por loja, nível do clube e canal (online/presencial/ambos). Métricas de uso exibidas em tempo real.

**Elementos:**
- Lista de campanhas com status (ativa/encerrada)
- Formulário: código, tipo, valor, validade, pedido mínimo
- Escopo: lojas específicas ou rede toda
- Restrição por nível do clube (Bronze, Silver, Gold, Platinum)
- Canal: online, na loja ou ambos
- Métricas: emitidos, pegos, usados, ticket médio com cupom

---

### 38 · Gestão de Banners
**Acesso:** Admin  
**Descrição:** Upload e agendamento dos banners exibidos na Home do app. Cada banner pode ser vinculado a um cupom, produto ou categoria para direcionar o clique do usuário. Suporte a múltiplos banners com ordenação e agendamento por data.

**Elementos:**
- Lista de banners com preview, status e período de exibição
- Upload de imagem (Supabase Storage)
- Configuração de link (cupom, produto, categoria, URL externa)
- Data de início e fim da exibição
- Ordenação por drag-and-drop

---

### 39 · Operação de Pedidos
**Acesso:** Admin  
**Descrição:** Fila de pedidos recebidos em tempo real por loja. O operador atualiza o status de cada pedido — a mudança é empurrada via WebSocket NestJS Gateway diretamente para o app do cliente. É o elo que fecha o ciclo de acompanhamento em tempo real.

**Elementos:**
- Fila de pedidos: número, itens, modo, forma de pagamento, tempo decorrido
- Botões de atualização de status: Aceitar → Em preparo → Pronto → Entregue
- Filtro por loja e por status
- Alerta sonoro para novos pedidos
- Indicação de pedidos atrasados (tempo acima do SLA)

---

### 40 · Relatórios & Fidelidade
**Acesso:** Admin  
**Descrição:** Painel analítico do programa de fidelidade e desempenho das campanhas. Permite ao gestor entender a distribuição de clientes por nível, o volume de pontos em circulação, quais cupons convertem melhor e quais conquistas estão sendo mais alcançadas.

**Elementos:**
- Distribuição de clientes por nível (Bronze/Silver/Gold/Platinum)
- Volume de pontos emitidos vs. resgatados por período
- Ranking de cupons por taxa de conversão (usados/pegos)
- Clientes próximos de subir de nível (oportunidade de campanha)
- Exportação CSV por relatório

---

## Resumo Executivo

| # | Área | Telas | Acesso |
|---|------|-------|--------|
| 1 | Onboarding & Autenticação | 01–06 | Público / Autenticada |
| 2 | Home | 07 | Autenticada |
| 3 | Fluxo de Pedido | 08–17 | Público (preview) + Autenticada |
| 4 | Cupons | 18–19 | Autenticada |
| 5 | Clube (Fidelidade) | 20–24 | Autenticada |
| 6 | Perfil | 25–31 | Autenticada (31 pública) |
| 7 | Geolocalização | 32–33 | Pública |
| 8 | Admin (web) | 34–40 | Admin |
| **Total** | | **40 telas** | 12 públicas · 21 autenticadas · 7 admin |

---

### Pontos de Atenção Técnica

- **Tela 17 (PIX QR Code):** UX de polling deve ter timeout claro e opção de fallback para outro método sem perder o pedido.
- **Tela 16 (Acompanhamento):** Implementar reconexão automática do WebSocket com FCM como fallback. A tela deve tratar ambos os estados transparentemente para o usuário.
- **Telas 31 (FAQ/Termos/Política):** Webviews Nuxt Content atualizáveis sem publicação de nova versão nas stores — estratégico para textos jurídicos e regulatórios.
- **Tela 39 (Operação de Pedidos):** É o gatilho do ciclo de tempo real. A latência entre a ação do operador e a atualização no app do cliente deve ser monitorada continuamente.
- **Telas 08–13 (Fluxo de Pedido):** A sacola deve persistir entre sessões (armazenada no backend, não apenas local) para não frustrar o usuário que fecha o app durante a navegação.

---

*Açaí App · Manux · Apresentação Técnica V1.0*
