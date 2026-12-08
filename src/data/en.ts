import type { SiteContent } from './types';

export const en = {
  meta: {
    title: 'Alberto Cavalcante | Websites and software for businesses',
    description:
      'Alberto Cavalcante builds websites and software for small and medium-sized businesses: more customers, less manual work and protected data.',
    jobTitle: 'Website and software developer',
  },
  ui: {
    skipToContent: 'Skip to content',
    backToTop: 'Back to top',
    homeLink: 'Home',
    mainNavigation: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    languageSelector: 'Language',
    carouselSlide: '{{index}} of {{slidesLength}}',
    carouselBullet: 'Go to testimonial {{index}}',
  },
  anchors: {
    intro: 'home',
    highlights: 'highlights',
    services: 'services',
    projects: 'projects',
    process: 'process',
    resume: 'experience',
    skills: 'skills',
    testimonials: 'testimonials',
    faq: 'faq',
    contact: 'contact',
  },
  navigation: [
    { section: 'services', label: 'Services' },
    { section: 'projects', label: 'Projects' },
    { section: 'process', label: 'Process' },
    { section: 'resume', label: 'Career' },
    { section: 'testimonials', label: 'Testimonials' },
    { section: 'contact', label: 'Contact' },
  ],
  header: {
    ctaLabel: 'Get in touch',
    ctaSection: 'contact',
  },
  hero: {
    title: {
      lead: 'Websites and software that',
      endings: ['win customers', 'save you time', 'guard your data'],
    },
    description:
      'For small and medium-sized businesses that want to grow without worrying about technology.',
    contactLabel: 'Start a conversation',
    projectsLabel: 'View projects',
    resumeLabel: 'Download resume',
    socialLabel: 'Social networks',
  },
  stats: [
    { value: '25', suffix: '+', label: 'Businesses\nserved' },
    { value: '40', suffix: '+', label: 'Projects\ndelivered' },
    { value: '6', label: 'Years of\nexperience' },
    { value: '25', suffix: '+', label: 'Technologies\nin use' },
  ],
  statement: {
    lead: 'Reliable software is built on simple decisions that are documented and tested.',
    highlight: 'That standard guides the planning, review and delivery of every project,',
    closing: 'from day one until the system is up and running in your business.',
  },
  highlights: {
    title: 'The standard of every delivery',
    description: 'Practices that keep a system understandable, secure and easy to evolve.',
    items: [
      {
        icon: 'bi:diagram-3',
        title: 'Documented architecture',
        description:
          'Recorded decisions and up-to-date diagrams, so the system stays understandable as the team grows.',
      },
      {
        icon: 'bi:shield-lock',
        title: 'Security by default',
        description:
          'Access control, input validation and dependency review from the first version.',
      },
      {
        icon: 'bi:check2-circle',
        title: 'Automated tests',
        description:
          'Unit and end-to-end tests run on every change, before anything reaches production.',
      },
      {
        icon: 'bi:arrow-repeat',
        title: 'Continuous delivery',
        description:
          'Small, frequent releases that are easy to roll back, with reproducible pipelines.',
      },
      {
        icon: 'bi:activity',
        title: 'Observability',
        description: 'Logs, metrics and alerts that reveal a problem before it reaches the user.',
      },
      {
        icon: 'bi:speedometer2',
        title: 'Measured performance',
        description: 'Response time targets set at the start and tracked with data.',
      },
    ],
  },
  services: {
    title: 'Services',
    description:
      'From architecture design to running in production, with technical ownership at every stage.',
    linkLabel: 'Talk about',
    items: [
      {
        title: 'Web development',
        description: 'Modern, responsive and accessible web applications, from planning to launch.',
      },
      {
        title: 'APIs and back-end',
        description:
          'Robust services and integrations focused on performance, structure and tests.',
      },
      {
        title: 'Application security',
        description: 'Vulnerability analysis and best practices applied to keep your systems safe.',
      },
      {
        title: 'Process automation',
        description: 'Scripts and tools that remove repetitive work and reduce manual errors.',
      },
    ],
  },
  projects: {
    title: 'Featured projects',
    description: 'A selection of systems, tools and automations.',
    filterLabel: 'Filter projects by category',
    allLabel: 'All',
    linkLabel: 'View repository',
    detailsLabel: 'View project details',
    page: {
      homeLabel: 'Home',
      breadcrumbLabel: 'Breadcrumb',
      roleLabel: 'Role',
      periodLabel: 'Period',
      stackLabel: 'Technologies',
      highlightsLabel: 'Highlights',
      repositoryLabel: 'View repository on GitHub',
      backLabel: 'Back to projects',
    },
    categories: [
      { id: 'web', label: 'Web' },
      { id: 'api', label: 'APIs' },
      { id: 'security', label: 'Security' },
      { id: 'automation', label: 'Automation' },
    ],
    items: [
      {
        slug: 'web-platform',
        title: 'Web platform',
        summary: 'Bilingual web application focused on performance and accessibility.',
        categories: ['web'],
        imageAlt: 'Home screen of the web platform',
      },
      {
        slug: 'service-api',
        title: 'Service API',
        summary: 'REST API with authentication, automated tests and documentation.',
        categories: ['api', 'web'],
        imageAlt: 'Service API response and latency chart',
      },
      {
        slug: 'vulnerability-scanner',
        title: 'Vulnerability scanner',
        summary: 'Command-line tool for auditing web applications.',
        categories: ['security'],
        imageAlt: 'Result of a vulnerability scanner run',
      },
      {
        slug: 'report-automation',
        title: 'Report automation',
        summary: 'Automatic report generation from multiple data sources.',
        categories: ['automation'],
        imageAlt: 'Automatically generated report',
      },
    ],
  },
  process: {
    title: 'How the work happens',
    description:
      'Four stages that keep deadlines, risks and decisions visible from start to finish.',
    items: [
      {
        title: 'Diagnosis',
        description:
          'Understand the problem, the users and the technical constraints before writing code.',
      },
      {
        title: 'Architecture',
        description:
          'Define components, risks and success criteria, with clear scope and deadlines.',
      },
      {
        title: 'Construction',
        description: 'Short deliveries, with code review and automated tests at every stage.',
      },
      {
        title: 'Operation',
        description: 'Release, monitoring and adjustments based on real use of the system.',
      },
    ],
  },
  resume: {
    experience: {
      title: 'Career',
      items: [
        {
          period: '2026 - Present',
          title: 'Data analysis',
          place: 'National Confederation of Industry (CNI)',
        },
        {
          period: '2026 - Present',
          title: 'Operations manager and cybersecurity instructor',
          place: 'UnBreakable, University of Brasília cybersecurity group',
        },
        {
          period: '2025 - Present',
          title: 'People management lead and web developer',
          place: 'EngNet Consultoria',
        },
        {
          period: '2025 - 2026',
          title: 'Management systems for embassies and consulates',
          place: 'Brazilian Ministry of Foreign Affairs',
        },
        {
          period: '2020 - 2025',
          title: 'Websites, automation and marketing for small and medium-sized businesses',
          place: 'Freelance',
        },
      ],
    },
    education: {
      title: 'Education',
      items: [
        {
          period: '2023 - 2028',
          title: "Bachelor's degree in Software Engineering",
          place: 'University of Brasília (UnB)',
        },
        {
          period: '2023 - 2025',
          title: 'Technologist degree in Systems Analysis and Development',
          place: 'IESB',
        },
      ],
    },
  },
  skills: {
    title: 'Technical skills',
    description: 'Tools used every day to create, publish and maintain websites and software.',
    stripLabel: 'Technologies used in the projects',
    groups: [
      {
        title: 'Programming languages',
        items: [
          { name: 'Python', icon: 'devicon-plain:python' },
          { name: 'JavaScript', icon: 'devicon-plain:javascript' },
          { name: 'TypeScript', icon: 'devicon-plain:typescript' },
          { name: 'Java', icon: 'devicon-plain:java' },
          { name: 'C', icon: 'devicon-plain:c' },
        ],
      },
      {
        title: 'Websites and applications',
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
        title: 'Data and automation',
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
        title: 'Infrastructure and publishing',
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
    title: 'Testimonials',
    description: 'Feedback from people who worked on the same projects and teams.',
    items: [],
  },
  faq: {
    title: 'Frequently asked questions',
    description: 'What usually comes up before a project starts.',
    contactLabel: 'Send another question',
    items: [
      {
        question: 'What kind of projects do you work on?',
        answer: [
          'Web applications, APIs, automation and application security, in new systems or systems already in production.',
        ],
      },
      {
        question: 'How does a collaboration start?',
        answer: [
          'With a conversation about the problem, the context and the constraints. Then you receive a proposal with scope and next steps.',
        ],
      },
      {
        question: 'Which technologies do you use the most?',
        answer: [
          'Mainly Python, JavaScript and TypeScript, along with automation and infrastructure tools. The technical skills section has the full list.',
        ],
      },
      {
        question: 'Can the work be remote?',
        answer: [
          'Yes. The work can be remote or hybrid, with clear communication and frequent updates.',
        ],
      },
      {
        question: 'How can I get in touch?',
        answer: [
          'Through the form on this page or on LinkedIn. Replies usually arrive within two business days.',
        ],
      },
    ],
  },
  callToAction: {
    title: 'Have a system to build or stabilize?',
    contactLabel: 'Start a conversation',
    resumeLabel: 'Download resume',
    projectsLabel: 'View projects',
  },
  contact: {
    title: 'Describe your project',
    description: 'Share the context and the goal. The reply goes to the email you provide.',
    form: {
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email address',
      phone: 'Phone number',
      subject: 'Subject',
      message: 'Message',
      required: 'required',
      optional: 'optional',
      submit: 'Send message',
      privacyNote: 'Your data is only used to reply to this message.',
      subjects: [
        { id: 'job', label: 'Professional opportunity' },
        { id: 'project', label: 'Project or service' },
        { id: 'partnership', label: 'Partnership' },
        { id: 'other', label: 'Something else' },
      ],
    },
    info: {
      label: 'Contact information',
      locationLabel: 'Location',
      location: 'Brasília, DF - Brazil',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
    },
    messages: {
      required: 'Please fill in this field.',
      tooShort: 'Use at least {min} characters.',
      tooLong: 'Use at most {max} characters.',
      invalidName: 'Use only letters, spaces, hyphens or apostrophes.',
      invalidEmail: 'Enter a valid email address.',
      disposableEmail: 'Please use a permanent email address.',
      invalidPhone: 'Enter a valid phone number, including the area code.',
      invalidSubject: 'Choose a subject from the list.',
      invisibleCharacters: 'The text contains invisible characters. Please type the message again.',
      markup: 'Please remove HTML tags or markup from the message.',
      code: 'Please remove code snippets or commands from the message.',
      links: 'For security reasons, please do not send links. Describe the content in text.',
      repetition: 'Avoid repeating the same character many times.',
      shouting: 'Avoid writing the whole message in capital letters.',
      blockedLanguage: 'The message contains terms that are not allowed. Please review the text.',
      fixErrors: 'Please review the highlighted fields before sending.',
      tooFast: 'For security reasons, wait a few seconds and send again.',
      verificationFailed: 'The submission could not be verified. Reload the page and try again.',
      rateLimited: 'You have sent messages recently. Please try again in a few minutes.',
      captchaPending: 'Please complete the security check and send again.',
      captchaFailed: 'The security check failed. Reload the page and try again.',
      sending: 'Sending your message...',
      success: 'Message sent. The reply goes to the email you provide.',
      failure: 'The message could not be sent right now. Try again later or reach me on LinkedIn.',
      networkFailure: 'Connection error. Check your internet connection and try again.',
      topicTemplate: 'I would like to talk about {topic}.',
      emailSubject: 'Website contact',
    },
  },
  footer: {
    navigationLabel: 'Footer navigation',
    rights: 'All rights reserved.',
  },
  notFound: {
    title: 'Page not found',
    description:
      'The page you are looking for does not exist or has been moved. Go back to the home page to keep browsing.',
    action: 'Back to home',
  },
} satisfies SiteContent;
