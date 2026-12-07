export const PLATFORM_LOGIN_URL = 'https://app.myappfree.online/login.html';
export const PLATFORM_BASE_URL = 'https://app.myappfree.online';
export const SITE_URL = 'https://myappfree.online';

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Recursos', href: '#recursos' },
  { label: 'Para quem é', href: '#para-quem' },
  { label: 'Planos', href: '#planos' },
  { label: 'Perguntas frequentes', href: '#faq' },
];

export interface OverviewPillar {
  number: string;
  title: string;
  description: string;
  caption: string;
}

export const OVERVIEW_PILLARS: OverviewPillar[] = [
  {
    number: '01',
    title: 'Crie',
    description:
      'Configure seu aplicativo e personalize as informações do projeto em um ambiente online direto e organizado.',
    caption: 'Nome, endereço web e identidade visual',
  },
  {
    number: '02',
    title: 'Gere',
    description:
      'Utilize a plataforma para processar seu projeto e gerar o arquivo APK de forma automatizada.',
    caption: 'Processamento automatizado na nuvem',
  },
  {
    number: '03',
    title: 'Publique',
    description:
      'Prepare seu aplicativo para distribuição e instalação em dispositivos Android conforme a necessidade do seu projeto.',
    caption: 'Pronto para download e distribuição',
  },
];

export interface PlatformFeature {
  id: string;
  title: string;
  description: string;
  icon:
    | 'smartphone'
    | 'globe'
    | 'palette'
    | 'package'
    | 'layout'
    | 'folder'
    | 'cloud'
    | 'wand';
  span?: 'wide' | 'normal';
}

export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    id: 'android-creation',
    title: 'Criação de aplicativos Android',
    description:
      'Estruture aplicativos voltados para o ecossistema Android diretamente pela plataforma online, sem precisar montar ambientes complexos de desenvolvimento.',
    icon: 'smartphone',
    span: 'wide',
  },
  {
    id: 'web-conversion',
    title: 'Conversão de projetos e sites em aplicativos',
    description:
      'Transforme sites, sistemas e conteúdos web existentes em uma experiência mobile dedicada para seus usuários acessarem no celular.',
    icon: 'globe',
    span: 'wide',
  },
  {
    id: 'identity-config',
    title: 'Configuração de nome e identidade do aplicativo',
    description:
      'Personalize o nome e os elementos de apresentação do seu projeto para manter a coerência visual da sua marca no dispositivo.',
    icon: 'palette',
  },
  {
    id: 'apk-generation',
    title: 'Geração automatizada de arquivos APK',
    description:
      'Inicie a geração do pacote APK pela própria interface da MyAppfree, sem compilação manual. No plano Free você pode gerar até 3 APKs; acima disso, o uso é liberado no plano Premium.',
    icon: 'package',
  },
  {
    id: 'dashboard-tracking',
    title: 'Painel para acompanhar seus aplicativos',
    description:
      'Visualize o andamento e as informações principais de cada aplicativo em um painel centralizado e fácil de navegar.',
    icon: 'layout',
  },
  {
    id: 'project-management',
    title: 'Gerenciamento dos projetos criados',
    description:
      'Organize seus projetos dentro da sua conta, consulte dados configurados e acesse os arquivos gerados sempre que precisar.',
    icon: 'folder',
  },
  {
    id: 'online-access',
    title: 'Acesso online à plataforma',
    description:
      'Utilize a MyAppfree diretamente pelo navegador, sem necessidade de instalar programas pesados no seu computador.',
    icon: 'cloud',
  },
  {
    id: 'simplified-experience',
    title: 'Experiência simplificada sem programação avançada',
    description:
      'Fluxo guiado e objetivo pensado para quem deseja tirar um aplicativo do papel mesmo sem domínio avançado de código.',
    icon: 'wand',
  },
];

export interface AudienceProfile {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'rocket' | 'store' | 'code' | 'layers' | 'compass';
}

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: 'entrepreneurs',
    title: 'Empreendedores',
    subtitle: 'Projetos próprios no mobile',
    description:
      'Ideal para quem deseja tirar uma ideia do papel e disponibilizar seu próprio aplicativo Android de forma ágil e organizada.',
    icon: 'rocket',
  },
  {
    id: 'small-business',
    title: 'Pequenas empresas',
    subtitle: 'Presença digital ampliada',
    description:
      'Para negócios que já possuem presença online e querem oferecer um ponto de acesso direto no smartphone dos seus clientes.',
    icon: 'store',
  },
  {
    id: 'developers',
    title: 'Desenvolvedores e profissionais de tecnologia',
    subtitle: 'Agilidade na geração de APKs',
    description:
      'Praticidade para empacotar projetos web em Android com fluxo automatizado e painel centralizado de acompanhamento.',
    icon: 'code',
  },
  {
    id: 'agencies',
    title: 'Agências e criadores digitais',
    subtitle: 'Entregas para clientes',
    description:
      'Estrutura pensada para profissionais que desenvolvem soluções digitais e precisam gerenciar diferentes projetos em um só lugar.',
    icon: 'layers',
  },
  {
    id: 'site-owners',
    title: 'Donos de sites e conteúdos web',
    subtitle: 'Do navegador para o celular',
    description:
      'Pessoas que já mantêm sites, portais ou catálogos e querem disponibilizar uma experiência mobile dedicada em Android.',
    icon: 'compass',
  },
];

export interface TimelineStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    number: '01',
    title: 'Acesse a plataforma',
    summary: 'Entre na sua conta MyAppfree.',
    detail: 'Faça login diretamente pelo navegador em app.myappfree.online para acessar seu painel.',
  },
  {
    number: '02',
    title: 'Configure seu projeto',
    summary: 'Informe os dados e personalize seu aplicativo.',
    detail: 'Defina nome, endereço do conteúdo web e as informações de identidade do seu aplicativo.',
  },
  {
    number: '03',
    title: 'Gere seu APK',
    summary: 'Inicie o processo de geração automatizada.',
    detail: 'A plataforma processa as configurações informadas para gerar o arquivo APK correspondente.',
  },
  {
    number: '04',
    title: 'Baixe seu aplicativo',
    summary: 'Acesse o arquivo gerado e prepare sua distribuição.',
    detail: 'Realize o download pelo painel e siga com a instalação ou distribuição em dispositivos Android.',
  },
];

/**
 * Estrutura preparada para receber os dados comerciais reais da MyAppfree.
 * Para atualizar os planos no futuro, basta substituir os campos abaixo
 * (name, price, billingNote, appLimit, features, highlights, ctaLabel, ctaHref)
 * pelos valores oficiais publicados na plataforma.
 */
export interface PlanSlot {
  id: string;
  name: string;
  category: string;
  price: string;
  billingNote: string;
  appLimit: string;
  features: string[];
  highlights: string;
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
}

export const PLANS_DATA: PlanSlot[] = [
  {
    id: 'plan-free',
    name: 'Plano Free',
    category: 'Para começar gratuitamente',
    price: 'Grátis',
    billingNote: 'Sem custo para iniciar na plataforma',
    appLimit: 'Até 3 APKs',
    features: [
      'Acesso online ao painel MyAppfree',
      'Configuração de nome e identidade do aplicativo',
      'Conversão de projeto web em aplicativo Android',
      'Geração automatizada de até 3 arquivos APK',
    ],
    highlights: 'Ideal para testar a plataforma e publicar seus primeiros projetos Android sem custo.',
    ctaLabel: 'Começar grátis',
    ctaHref: PLATFORM_LOGIN_URL,
  },
  {
    id: 'plan-premium',
    name: 'Plano Premium',
    category: 'Acima de 3 APKs',
    price: 'Valor em breve',
    billingNote: 'Consulte as condições atualizadas na plataforma',
    appLimit: 'Acima de 3 APKs (conforme plano contratado)',
    features: [
      'Todos os recursos essenciais da plataforma',
      'Liberação para gerar acima de 3 arquivos APK',
      'Painel centralizado para acompanhar aplicativos',
      'Gerenciamento organizado dos projetos criados',
    ],
    highlights: 'Indicado para quem precisa ultrapassar o limite de 3 APKs do plano gratuito.',
    ctaLabel: 'Acessar plataforma',
    ctaHref: PLATFORM_LOGIN_URL,
    featured: true,
  },
];

export const PLAY_CONSOLE_URL = 'https://play.google.com/console';

export interface PlayStoreStep {
  number: string;
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  instructions: string[];
  checklist: string[];
  tip: string;
}

export const PLAY_STORE_STEPS: PlayStoreStep[] = [
  {
    number: '01',
    id: 'download-test',
    title: 'Baixe e teste o seu APK pronto',
    shortLabel: 'Download e teste',
    summary:
      'Antes de ir para a loja, faça o download do arquivo gerado no painel da MyAppfree e valide a experiência em um celular Android.',
    instructions: [
      'Acesse sua conta em app.myappfree.online e baixe o arquivo APK gerado para o seu projeto.',
      'Transfira o arquivo para um smartphone Android compatível e realize a instalação de teste (permitindo fontes desconhecidas apenas para essa validação).',
      'Confira se o nome do aplicativo, o ícone, o carregamento do seu site/projeto e a navegação entre telas estão corretos.',
    ],
    checklist: [
      'Arquivo APK baixado do painel MyAppfree',
      'Nome e identidade visual conferidos no celular',
      'Links e páginas principais testados em Android real',
    ],
    tip: 'Se notar qualquer ajuste de nome, ícone ou endereço web, corrija primeiro no seu projeto dentro da MyAppfree antes de enviar para a loja.',
  },
  {
    number: '02',
    id: 'developer-account',
    title: 'Crie sua conta no Google Play Console',
    shortLabel: 'Conta de desenvolvedor',
    summary:
      'Toda publicação oficial na Google Play Store é feita pelo painel Google Play Console vinculado à sua conta Google.',
    instructions: [
      'Acesse play.google.com/console e entre com a conta Google que será responsável pelo aplicativo.',
      'Escolha o tipo de conta adequado ao seu perfil (pessoal ou organizacional/empresa).',
      'Conclua o cadastro, realize a verificação de identidade solicitada pelo Google e efetue o pagamento da taxa única de registro de desenvolvedor definida na plataforma.',
    ],
    checklist: [
      'Conta Google ativa com autenticação em duas etapas',
      'Tipo de conta definido (pessoal ou empresa)',
      'Identidade verificada e registro aprovado no Play Console',
    ],
    tip: 'Contas pessoais criadas recentemente podem ter etapa de teste fechado obrigatório exigida pelo Google antes da liberação em produção.',
  },
  {
    number: '03',
    id: 'store-assets',
    title: 'Prepare os materiais da ficha da loja',
    shortLabel: 'Imagens e textos',
    summary:
      'Organize previamente os textos, imagens e links obrigatórios que aparecerão na página pública do seu aplicativo na Play Store.',
    instructions: [
      'Prepare o ícone do aplicativo em alta resolução (512 × 512 px, PNG ou JPEG) e o gráfico de recursos/capa (1024 × 500 px).',
      'Capture telas reais do seu aplicativo rodando no celular (mínimo recomendado de 2 a 8 capturas em boa resolução).',
      'Redija o título do app, uma descrição curta objetiva, a descrição completa e tenha a URL pública da sua Política de Privacidade.',
    ],
    checklist: [
      'Ícone 512 × 512 px e imagem de capa 1024 × 500 px',
      'Capturas de tela do aplicativo em celular Android',
      'Descrição curta, descrição completa e link de Política de Privacidade',
    ],
    tip: 'Evite capturas cortadas ou textos genéricos na descrição: explique com clareza o que o usuário encontra ao abrir o aplicativo.',
  },
  {
    number: '04',
    id: 'create-app-forms',
    title: 'Crie o app e preencha os formulários',
    shortLabel: 'Cadastro e políticas',
    summary:
      'Cadastre o novo aplicativo no painel do Google Play Console e responda às declarações obrigatórias de conteúdo e privacidade.',
    instructions: [
      'No menu principal do Play Console, clique em "Criar app", informe o nome, idioma padrão (Português — Brasil), categoria e se o aplicativo é gratuito ou pago.',
      'Aceite as declarações de políticas do programa para desenvolvedores do Google Play.',
      'No painel "Conteúdo do app", preencha classificação indicativa, público-alvo, formulário de segurança dos dados, acesso ao app (caso exija login) e informe a URL da Política de Privacidade.',
    ],
    checklist: [
      'App criado com nome, idioma e categoria corretos',
      'Questionário de classificação indicativa concluído',
      'Segurança dos dados e Política de Privacidade preenchidos',
    ],
    tip: 'Preencha todos os itens do menu "Conteúdo do app" com sinceridade — informações divergentes costumam ser o principal motivo de reprovação na revisão.',
  },
  {
    number: '05',
    id: 'upload-package',
    title: 'Envie o pacote em uma nova versão',
    shortLabel: 'Upload da versão',
    summary:
      'Selecione a faixa de lançamento (teste interno, teste fechado ou produção) e faça o envio do arquivo assinado do aplicativo.',
    instructions: [
      'No menu lateral do Play Console, abra a seção "Testar e lançar" (Testes fechados ou Produção) e clique em "Criar nova versão".',
      'Ative ou confirme a assinatura de apps do Google Play (Play App Signing) conforme orientado na tela.',
      'Faça o upload do pacote do aplicativo seguindo o formato aceito pelo Play Console, informe o nome da versão e adicione notas de lançamento resumindo o app.',
    ],
    checklist: [
      'Faixa de lançamento selecionada (Teste ou Produção)',
      'Assinatura do aplicativo configurada no Play Console',
      'Pacote enviado sem alertas bloqueantes e notas preenchidas',
    ],
    tip: 'Atenção ao formato: o arquivo APK é ideal para instalação direta e testes no Android. Para novos aplicativos publicados na Google Play Store, o Google exige o formato Android App Bundle (.aab) assinado — confira sempre as orientações exibidas na tela de upload do Play Console.',
  },
  {
    number: '06',
    id: 'review-publish',
    title: 'Envie para revisão e acompanhe',
    shortLabel: 'Revisão e publicação',
    summary:
      'Revise as pendências do painel, confirme o envio para análise oficial do Google Play e aguarde a aprovação na loja.',
    instructions: [
      'Clique em "Avançar" na versão criada e verifique se há avisos ou erros pendentes nas configurações de países, ficha da loja ou políticas.',
      'Abra a aba "Visão geral da publicação" e confirme o envio das alterações para revisão do Google.',
      'Acompanhe o status pelo painel ou por e-mail. Assim que aprovado, o aplicativo será publicado e você receberá o link oficial na Google Play Store.',
    ],
    checklist: [
      'Países e regiões de distribuição selecionados',
      'Nenhuma pendência obrigatória em aberto no painel',
      'Versão enviada para análise oficial do Google Play',
    ],
    tip: 'O prazo de análise varia conforme o tipo de conta e as regras vigentes do Google Play. Acompanhe seu e-mail cadastrado caso a equipe do Google solicite algum ajuste.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is',
    question: 'O que é a MyAppfree?',
    answer:
      'A MyAppfree é uma plataforma online que permite criar aplicativos Android a partir de sites, projetos e conteúdos web, oferecendo ferramentas de configuração e geração automatizada de arquivos APK diretamente pelo navegador.',
  },
  {
    id: 'coding-needed',
    question: 'Preciso saber programar?',
    answer:
      'Não é necessário ter conhecimento avançado de programação. O fluxo da MyAppfree foi desenhado para simplificar a configuração dos dados do projeto, a personalização da identidade do aplicativo e o início da geração do APK.',
  },
  {
    id: 'convert-website',
    question: 'Posso transformar meu site em aplicativo?',
    answer:
      'Sim. A plataforma foi desenvolvida para converter sites, projetos e conteúdos web em aplicativos Android, permitindo que seus usuários acessem seu conteúdo em uma experiência mobile dedicada.',
  },
  {
    id: 'what-is-apk',
    question: 'O que é um arquivo APK?',
    answer:
      'APK (Android Package Kit) é o formato padrão de pacote utilizado pelo sistema operacional Android para instalação e distribuição de aplicativos em dispositivos móveis compatíveis.',
  },
  {
    id: 'access-apps',
    question: 'Como faço para acessar meus aplicativos?',
    answer:
      'Todos os projetos criados ficam disponíveis no painel da sua conta em app.myappfree.online. Basta entrar com seu login para consultar configurações, acompanhar o processamento e baixar os arquivos gerados.',
  },
  {
    id: 'how-generation-works',
    question: 'Como funciona a geração dos aplicativos?',
    answer:
      'Após acessar a plataforma, você cadastra as informações do seu projeto, configura a identidade do aplicativo e inicia a geração automatizada. O sistema processa os dados configurados e disponibiliza o arquivo APK no seu painel.',
  },
  {
    id: 'how-to-see-plans',
    question: 'Como posso conhecer os planos?',
    answer:
      'A MyAppfree oferece o plano Free com geração de até 3 APKs e o plano Premium para quem precisa gerar acima desse limite. O valor e as condições oficiais do plano pago serão atualizados nesta página e podem ser consultados diretamente na plataforma em app.myappfree.online.',
  },
];
