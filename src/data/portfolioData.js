export const navItems = [
  { id: 'hero', label: 'home', href: '#hero' },
  { id: 'about', label: 'about', href: '#about' },
  { id: 'projects', label: 'projects', href: '#projects' },
  { id: 'skills', label: 'skills', href: '#skills' },
];

export const heroData = {
  greeting: 'Olá, me chamo',
  name: 'Rafael Macedo',
  role: 'Desenvolvedor Full Stack',
  avatar: '/profile.jpg',
  fallbackInitial: 'R',
  fallbackSub: 'DEV',
  bio: [
    'Estudante de **Engenharia de Software**, combinando experiência prática em desenvolvimento **Fullstack, QA e DevOps** com foco em alta disponibilidade, eficiência e arquitetura escalável.',
    'Atualmente atuo como **Desenvolvedor Fullstack**, sendo responsável pela arquitetura frontend e microsserviços do ecossistema financeiro de um sistema de viagens (transações, despesas, carteiras e reembolsos).',
    'Possuo histórico como QA estruturando automação de testes E2E e pipelines de CI/CD. Minha atuação central é com **TypeScript, Next.js, React, NestJS, MySQL, PostgreSQL, Docker e Kubernetes**.'
  ],
  socialLinks: [
    {
      name: 'Download CV',
      href: '#',
      icon: 'download',
      title: 'Visualizar / Baixar Currículo',
      action: 'cv-modal'
    },
    {
      name: 'GitHub',
      href: 'https://github.com/rafaelrmacedo',
      icon: 'github',
      title: 'Perfil no GitHub',
      external: true
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rafael-macedo-656057216/',
      icon: 'linkedin',
      title: 'Perfil no LinkedIn',
      external: true
    },
    {
      name: 'Email',
      href: 'mailto:rafaelrodriguesmacedo2004@gmail.com',
      icon: 'email',
      title: 'Enviar E-mail'
    }
  ]
};

export const aboutData = {
  title: 'Sobre mim',
  command: 'cat ./Sobre_mim.md',
  summary: [
    'Sou estudante de engenharia de software e atuo no desenvolvimento de soluções completas de software, transitando com facilidade entre frontend, backend, garantia de qualidade (QA) e cloud.',
    'Tenho experiência sólida na construção de sistemas críticos com foco em regras de negócio complexas, modelagem de banco de dados, validação rigorosa de dados e entrega contínua com testes automatizados.',
    'Busco constantemente por código e arquitetura limpa para construir aplicações modernas, testáveis e fáceis de evoluir.'
  ],
  experiences: [
    {
      role: 'Desenvolvedor Fullstack',
      company: 'PASS',
      period: 'Abr 2026 - Presente',
      current: true,
      description: 'Atuação na equipe principal de desenvolvimento na gestão do ecossistema financeiro de um sistema de viagens.',
      highlights: [
        'Responsável pelo design, desenvolvimento e manutenção de serviços robustos para transações financeiras, despesas, carteiras e reembolsos.',
        'Arquitetura de interfaces financeiras no frontend com Next.js, React e TypeScript, garantindo validação rigorosa de dados.',
        'Desenvolvimento de microsserviços escaláveis e seguros no backend utilizando NestJS, TypeScript e MySQL.'
      ],
      tags: ['TypeScript', 'Next.js', 'React', 'NestJS', 'MySQL', 'Microsserviços']
    },
    {
      role: 'QA / Test Automation',
      company: 'Quarta Casa',
      period: 'Jul 2025 - Nov 2025',
      current: false,
      description: 'Estruturação de processos de teste e qualidade em ambiente ágil com foco na estabilidade do produto.',
      highlights: [
        'Automatização de mais de 20 cenários críticos da aplicação com testes end-to-end (E2E), reduzindo em 60% o tempo de testes manuais.',
        'Integração contínua de testes em pipelines de CI/CD via GitHub Actions para identificação precoce de falhas.',
        'Modelagem de cenários de teste com Gherkin e gestão de ciclos de execução no Jira e Zephyr para suporte ao time de engenharia.'
      ],
      tags: ['Playwright', 'Puppeteer', 'GitHub Actions', 'CI/CD', 'Gherkin', 'Jira', 'Scrum']
    }
  ],
  education: {
    degree: 'Bacharelado em Engenharia de Software',
    institution: 'Jala University, USA - Remoto',
    period: 'Jan 2024 - Dez 2027',
    status: 'Em andamento',
  }
};

export const skillsData = {
  title: 'Habilidades & Tecnologias',
  command: './Habilidades.sh --list-all',
  categories: [
    {
      name: 'Linguagens',
      icon: 'code',
      skills: ['TypeScript', 'JavaScript', 'SQL']
    },
    {
      name: 'Frontend & Frameworks',
      icon: 'layout',
      skills: ['Next.js', 'React', 'Vue.js', 'HTML5 / CSS3', 'Tailwind CSS']
    },
    {
      name: 'Backend & Arquitetura',
      icon: 'server',
      skills: ['NestJS', 'Node.js', 'APIs RESTful', 'Microsserviços']
    },
    {
      name: 'Testes & QA',
      icon: 'check-circle',
      skills: ['Playwright', 'Puppeteer', 'Testes E2E', 'Gherkin', 'Jira', 'Zephyr']
    },
    {
      name: 'Bancos de Dados',
      icon: 'database',
      skills: ['MySQL', 'PostgreSQL']
    },
    {
      name: 'DevOps & Infraestrutura',
      icon: 'cloud',
      skills: ['Linux', 'Docker', 'Kubernetes', 'Google Cloud', 'GitHub Actions', 'GitLab CI', 'Git']
    }
  ],
  softSkills: [
    'Comunicação eficaz',
    'Resolução de problemas',
    'Aprendizagem rápida',
    'Proatividade & Autonomia',
    'Adaptabilidade',
    'Inteligência emocional',
    'Trabalho em equipe',
    'Atenção a detalhes'
  ]
};

export const projectsData = {
  title: 'Projetos',
  command: 'ls -la ./projects/',
  projects: [
    {
      id: 'pix-pro',
      name: 'PixPro',
      tagline: 'Plataforma Distribuída de Processamento de Imagens com IA',
      description: 'Plataforma escalável com microsserviços, CQRS e arquitetura orientada a eventos para processamento distribuído de imagens.',
      highlights: [
        'Microsserviços desacoplados com mensageria assíncrona via RabbitMQ e API Gateway unificado',
        'Padrão CQRS com PostgreSQL para gravação e Redis para leitura rápida',
        'Notificações em tempo real via WebSockets e observabilidade com Prometheus e Circuit Breaker.',
        'Ambiente multi-container com Docker Compose e esteira de CI/CD automatizada no GitLab'
      ],
      technologies: ['TypeScript', 'React', 'NestJS', 'Node.js', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker', 'Prometheus'],
      github: 'https://github.com/rafaelrmacedo/pix-pro'
    },
    {
      id: 'playwright-api-framework',
      name: 'Playwright API Testing Framework',
      tagline: 'Framework de Testes de API & Biblioteca NPM Reutilizável',
      description: 'Biblioteca NPM type-safe e reutilizável construída sobre o APIRequestContext do Playwright para automação de testes de API e validação contratual.',
      highlights: [
        'Distribuída como biblioteca TypeScript modular com tipagem completa',
        'Fixtures customizadas com injeção de handler HTTP para testes limpos',
        'Validação de contratos de API',
        'Tratamento centralizado de requisições com logging automático de requests e responses'
      ],
      technologies: ['TypeScript', 'Playwright', 'Node.js', 'NPM', 'pnpm', 'OpenAPI'],
      github: 'https://github.com/rafaelrmacedo/playwright-api-framework'
    }
  ]
};
