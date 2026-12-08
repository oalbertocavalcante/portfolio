import type { SiteContent } from './types';

export const pt = {
  meta: {
    title: 'Alberto Cavalcante | Sites e sistemas para empresas',
    description:
      'Alberto Cavalcante cria sites e sistemas para pequenas e médias empresas: mais clientes, menos trabalho manual e dados protegidos.',
    jobTitle: 'Desenvolvedor de sites e sistemas',
  },
  ui: {
    skipToContent: 'Pular para o conteúdo',
    backToTop: 'Voltar ao topo',
    homeLink: 'Início',
    mainNavigation: 'Navegação principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    switchToLight: 'Ativar tema claro',
    switchToDark: 'Ativar tema escuro',
    languageSelector: 'Idioma',
    carouselSlide: '{{index}} de {{slidesLength}}',
    carouselBullet: 'Ir para o depoimento {{index}}',
  },
  anchors: {
    intro: 'inicio',
    highlights: 'destaques',
    services: 'servicos',
    projects: 'projetos',
    process: 'metodo',
    resume: 'experiencia',
    skills: 'habilidades',
    testimonials: 'depoimentos',
    faq: 'perguntas',
    contact: 'contato',
  },
  navigation: [
    { section: 'services', label: 'Serviços' },
    { section: 'projects', label: 'Projetos' },
    { section: 'process', label: 'Método' },
    { section: 'resume', label: 'Trajetória' },
    { section: 'testimonials', label: 'Depoimentos' },
    { section: 'contact', label: 'Contato' },
  ],
  header: {
    ctaLabel: 'Entrar em contato',
    ctaSection: 'contact',
  },
  hero: {
    title: {
      lead: 'Sites e sistemas que',
      endings: ['atraem mais clientes', 'poupam seu tempo', 'protegem seus dados'],
    },
    description:
      'Para pequenas e médias empresas que querem crescer sem se preocupar com tecnologia.',
    contactLabel: 'Iniciar uma conversa',
    projectsLabel: 'Ver projetos',
    resumeLabel: 'Baixar currículo',
    socialLabel: 'Redes sociais',
  },
  stats: [
    { value: '25', suffix: '+', label: 'Empresas\natendidas' },
    { value: '40', suffix: '+', label: 'Projetos\nentregues' },
    { value: '6', label: 'Anos de\nexperiência' },
    { value: '25', suffix: '+', label: 'Tecnologias\nem uso' },
  ],
  statement: {
    lead: 'Um sistema confiável é resultado de decisões simples, documentadas e testadas.',
    highlight: 'Esse é o padrão seguido no planejamento, na revisão e na entrega de cada projeto,',
    closing: 'do primeiro dia até o sistema estar funcionando na sua empresa.',
  },
  highlights: {
    title: 'O padrão de cada entrega',
    description: 'Práticas que mantêm um sistema compreensível, seguro e fácil de evoluir.',
    items: [
      {
        icon: 'bi:diagram-3',
        title: 'Arquitetura documentada',
        description:
          'Decisões registradas e diagramas atualizados, para que o sistema continue compreensível quando a equipe crescer.',
      },
      {
        icon: 'bi:shield-lock',
        title: 'Segurança por padrão',
        description:
          'Controle de acesso, validação de entrada e revisão de dependências desde a primeira versão.',
      },
      {
        icon: 'bi:check2-circle',
        title: 'Testes automatizados',
        description:
          'Testes unitários e de ponta a ponta executados em cada alteração, antes de chegar à produção.',
      },
      {
        icon: 'bi:arrow-repeat',
        title: 'Entrega contínua',
        description:
          'Publicações pequenas, frequentes e fáceis de reverter, com pipelines reproduzíveis.',
      },
      {
        icon: 'bi:activity',
        title: 'Observabilidade',
        description:
          'Logs, métricas e alertas que revelam o problema antes de ele chegar ao usuário.',
      },
      {
        icon: 'bi:speedometer2',
        title: 'Desempenho medido',
        description: 'Metas de tempo de resposta definidas no início e acompanhadas com dados.',
      },
    ],
  },
  services: {
    title: 'Serviços',
    description:
      'Do desenho da arquitetura à operação em produção, com responsabilidade técnica em cada etapa.',
    linkLabel: 'Conversar sobre',
    items: [
      {
        title: 'Desenvolvimento web',
        description:
          'Aplicações web modernas, responsivas e acessíveis, do planejamento à publicação.',
      },
      {
        title: 'APIs e back-end',
        description:
          'Serviços e integrações robustos, com foco em desempenho, organização e testes.',
      },
      {
        title: 'Segurança de aplicações',
        description:
          'Análise de vulnerabilidades e aplicação de boas práticas para proteger seus sistemas.',
      },
      {
        title: 'Automação de processos',
        description:
          'Scripts e ferramentas que eliminam tarefas repetitivas e reduzem erros manuais.',
      },
    ],
  },
  projects: {
    title: 'Projetos em destaque',
    description: 'Uma seleção de sistemas, ferramentas e automações.',
    filterLabel: 'Filtrar projetos por categoria',
    allLabel: 'Todos',
    linkLabel: 'Ver repositório',
    detailsLabel: 'Ver detalhes do projeto',
    page: {
      homeLabel: 'Início',
      breadcrumbLabel: 'Trilha de navegação',
      roleLabel: 'Função',
      periodLabel: 'Período',
      stackLabel: 'Tecnologias',
      highlightsLabel: 'Destaques',
      repositoryLabel: 'Ver repositório no GitHub',
      backLabel: 'Voltar aos projetos',
    },
    categories: [
      { id: 'web', label: 'Web' },
      { id: 'api', label: 'APIs' },
      { id: 'security', label: 'Segurança' },
      { id: 'automation', label: 'Automação' },
    ],
    items: [
      {
        slug: 'web-platform',
        title: 'Plataforma web',
        summary: 'Aplicação web bilíngue com foco em desempenho e acessibilidade.',
        categories: ['web'],
        imageAlt: 'Tela inicial da plataforma web',
      },
      {
        slug: 'service-api',
        title: 'API de serviços',
        summary: 'API REST com autenticação, testes automatizados e documentação.',
        categories: ['api', 'web'],
        imageAlt: 'Resposta da API de serviços e gráfico de latência',
      },
      {
        slug: 'vulnerability-scanner',
        title: 'Scanner de vulnerabilidades',
        summary: 'Ferramenta de linha de comando para auditoria de aplicações web.',
        categories: ['security'],
        imageAlt: 'Resultado de uma varredura do scanner de vulnerabilidades',
      },
      {
        slug: 'report-automation',
        title: 'Automação de relatórios',
        summary: 'Geração automática de relatórios a partir de múltiplas fontes de dados.',
        categories: ['automation'],
        imageAlt: 'Relatório gerado automaticamente',
      },
    ],
  },
  process: {
    title: 'Como o trabalho acontece',
    description: 'Quatro etapas que tornam prazos, riscos e decisões visíveis do início ao fim.',
    items: [
      {
        title: 'Diagnóstico',
        description:
          'Entender o problema, os usuários e as restrições técnicas antes de escrever código.',
      },
      {
        title: 'Arquitetura',
        description:
          'Definir componentes, riscos e critérios de sucesso, com escopo e prazos claros.',
      },
      {
        title: 'Construção',
        description: 'Entregas curtas, com revisão de código e testes automatizados em cada etapa.',
      },
      {
        title: 'Operação',
        description: 'Publicação, monitoramento e ajustes com base no uso real do sistema.',
      },
    ],
  },
  resume: {
    experience: {
      title: 'Trajetória',
      items: [
        {
          period: '2026 - Atual',
          title: 'Análise de dados',
          place: 'Confederação Nacional da Indústria (CNI)',
        },
        {
          period: '2026 - Atual',
          title: 'Gerente operacional e instrutor de cibersegurança',
          place: 'UnBreakable, grupo de cibersegurança da UnB',
        },
        {
          period: '2025 - Atual',
          title: 'Líder de gestão de pessoas e desenvolvedor web',
          place: 'EngNet Consultoria',
        },
        {
          period: '2025 - 2026',
          title: 'Sistemas de gestão para embaixadas e consulados',
          place: 'Ministério das Relações Exteriores',
        },
        {
          period: '2020 - 2025',
          title: 'Sites, automação e marketing para pequenas e médias empresas',
          place: 'Autônomo',
        },
      ],
    },
    education: {
      title: 'Formação',
      items: [
        {
          period: '2023 - 2028',
          title: 'Bacharelado em Engenharia de Software',
          place: 'Universidade de Brasília (UnB)',
        },
        {
          period: '2023 - 2025',
          title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
          place: 'IESB',
        },
      ],
    },
  },
  skills: {
    title: 'Competências técnicas',
    description: 'Ferramentas usadas no dia a dia para criar, publicar e manter sites e sistemas.',
    stripLabel: 'Tecnologias usadas nos projetos',
    groups: [
      {
        title: 'Linguagens de programação',
        items: [
          { name: 'Python', icon: 'devicon-plain:python' },
          { name: 'JavaScript', icon: 'devicon-plain:javascript' },
          { name: 'TypeScript', icon: 'devicon-plain:typescript' },
          { name: 'Java', icon: 'devicon-plain:java' },
          { name: 'C', icon: 'devicon-plain:c' },
        ],
      },
      {
        title: 'Sites e aplicações',
        items: [
          { name: 'HTML', icon: 'devicon-plain:html5' },
          { name: 'CSS', icon: 'devicon-plain:css3' },
          { name: 'React', icon: 'devicon:react' },
          { name: 'Next.js', icon: 'devicon-plain:nextjs' },
          { name: 'Node.js', icon: 'devicon-plain:nodejs' },
          { name: 'FastAPI', icon: 'devicon-plain:fastapi' },
          { name: 'WordPress', icon: 'devicon-plain:wordpress' },
        ],
      },
      {
        title: 'Dados e automação',
        items: [
          { name: 'SQL', icon: 'bi:database' },
          { name: 'PostgreSQL', icon: 'devicon-plain:postgresql' },
          { name: 'Excel', icon: 'bi:file-earmark-excel' },
          { name: 'Power BI', icon: 'bi:bar-chart-line' },
          { name: 'Power Apps', icon: 'bi:microsoft' },
          { name: 'Power Automate', icon: 'bi:lightning-charge' },
          { name: 'n8n', icon: 'devicon:n8n' },
          { name: 'VBA', icon: 'bi:braces' },
        ],
      },
      {
        title: 'Design',
        items: [
          { name: 'Figma', icon: 'devicon-plain:figma' },
          { name: 'Photoshop', icon: 'devicon-plain:photoshop' },
          { name: 'Illustrator', icon: 'devicon-plain:illustrator' },
          { name: 'Framer', icon: 'devicon:framermotion' },
        ],
      },
      {
        title: 'Infraestrutura e publicação',
        items: [
          { name: 'Docker', icon: 'devicon-plain:docker' },
          { name: 'Linux', icon: 'devicon-plain:linux' },
          { name: 'Git', icon: 'devicon-plain:git' },
          { name: 'GitHub Actions', icon: 'devicon-plain:githubactions' },
        ],
      },
    ],
  },
  testimonials: {
    title: 'Depoimentos',
    description: 'Relatos de quem trabalhou nos mesmos projetos e equipes.',
    items: [],
  },
  faq: {
    title: 'Perguntas frequentes',
    description: 'O que costuma surgir antes de começar um projeto.',
    contactLabel: 'Enviar outra pergunta',
    items: [
      {
        question: 'Em que tipo de projeto você atua?',
        answer: [
          'Aplicações web, APIs, automação e segurança de aplicações, em sistemas novos ou já em produção.',
        ],
      },
      {
        question: 'Como começa uma colaboração?',
        answer: [
          'Com uma conversa sobre o problema, o contexto e as restrições. Em seguida, você recebe uma proposta de escopo e próximos passos.',
        ],
      },
      {
        question: 'Quais tecnologias você mais utiliza?',
        answer: [
          'Principalmente Python, JavaScript e TypeScript, além de ferramentas de automação e infraestrutura. A seção de competências traz a lista completa.',
        ],
      },
      {
        question: 'O trabalho pode ser remoto?',
        answer: [
          'Sim. O trabalho pode ser remoto ou híbrido, com comunicação clara e acompanhamento frequente.',
        ],
      },
      {
        question: 'Como entrar em contato?',
        answer: [
          'Pelo formulário desta página ou pelo LinkedIn. A resposta costuma chegar em até dois dias úteis.',
        ],
      },
    ],
  },
  callToAction: {
    title: 'Tem um sistema para construir ou estabilizar?',
    contactLabel: 'Iniciar uma conversa',
    resumeLabel: 'Baixar currículo',
    projectsLabel: 'Ver projetos',
  },
  contact: {
    title: 'Descreva o seu projeto',
    description: 'Informe o contexto e o objetivo. A resposta chega pelo e-mail informado.',
    form: {
      firstName: 'Nome',
      lastName: 'Sobrenome',
      email: 'Endereço de e-mail',
      phone: 'Telefone',
      subject: 'Assunto',
      message: 'Mensagem',
      required: 'obrigatório',
      optional: 'opcional',
      submit: 'Enviar mensagem',
      privacyNote: 'Seus dados são usados apenas para responder a esta mensagem.',
      subjects: [
        { id: 'job', label: 'Oportunidade profissional' },
        { id: 'project', label: 'Projeto ou serviço' },
        { id: 'partnership', label: 'Parceria' },
        { id: 'other', label: 'Outro assunto' },
      ],
    },
    info: {
      label: 'Informações de contato',
      locationLabel: 'Localização',
      location: 'Brasília, DF - Brasil',
      emailLabel: 'E-mail',
      phoneLabel: 'Telefone',
    },
    messages: {
      required: 'Preencha este campo.',
      tooShort: 'Use pelo menos {min} caracteres.',
      tooLong: 'Use no máximo {max} caracteres.',
      invalidName: 'Use apenas letras, espaços, hífen ou apóstrofo.',
      invalidEmail: 'Informe um endereço de e-mail válido.',
      disposableEmail: 'Use um endereço de e-mail permanente.',
      invalidPhone: 'Informe um telefone válido, com DDD.',
      invalidSubject: 'Selecione um assunto da lista.',
      invisibleCharacters: 'O texto contém caracteres invisíveis. Digite a mensagem novamente.',
      markup: 'Remova tags HTML ou marcações da mensagem.',
      code: 'Remova trechos de código ou comandos da mensagem.',
      links: 'Por segurança, não envie links. Descreva o conteúdo em texto.',
      repetition: 'Evite repetir o mesmo caractere muitas vezes.',
      shouting: 'Evite escrever a mensagem toda em letras maiúsculas.',
      blockedLanguage: 'A mensagem contém termos não permitidos. Revise o texto.',
      fixErrors: 'Revise os campos destacados antes de enviar.',
      tooFast: 'Por segurança, aguarde alguns segundos e envie novamente.',
      verificationFailed: 'Não foi possível validar o envio. Recarregue a página e tente de novo.',
      rateLimited: 'Você já enviou mensagens recentemente. Tente novamente em alguns minutos.',
      captchaPending: 'Conclua a verificação de segurança e envie novamente.',
      captchaFailed: 'A verificação de segurança falhou. Recarregue a página e tente de novo.',
      sending: 'Enviando sua mensagem...',
      success: 'Mensagem enviada. A resposta chega pelo e-mail informado.',
      failure:
        'Não foi possível enviar agora. Tente novamente mais tarde ou fale comigo pelo LinkedIn.',
      networkFailure: 'Falha de conexão. Verifique sua internet e tente novamente.',
      topicTemplate: 'Gostaria de conversar sobre {topic}.',
      emailSubject: 'Contato pelo site',
    },
  },
  footer: {
    navigationLabel: 'Navegação do rodapé',
    rights: 'Todos os direitos reservados.',
  },
  notFound: {
    title: 'Página não encontrada',
    description:
      'O endereço que você acessou não existe ou foi movido. Volte para a página inicial para continuar navegando.',
    action: 'Voltar ao início',
  },
} satisfies SiteContent;
