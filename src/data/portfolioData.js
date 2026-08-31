export const navItems = [
  { id: 'hero', label: 'home', href: '#hero' },
  { id: 'about', label: 'about', href: '#about' },
  { id: 'projects', label: 'projects', href: '#projects' },
  { id: 'skills', label: 'skills', href: '#skills' },
  { id: 'contact', label: 'contact', href: '#contact' },
];

export const heroData = {
  greeting: 'Olá, me chamo',
  name: 'Rafael',
  role: 'Desenvolvedor Full Stack',
  avatar: '/profile.jpg',
  fallbackInitial: 'R',
  fallbackSub: 'DEV',
  bio: [
    'Desenvolvo aplicações web, interfaces e APIs, atuando entre Front-end e Back-end conforme as necessidades de cada produto.',
    'Sou estudante de Engenharia de Software e desenvolvo software com paixão pela tecnologia, combinando formação técnica, projetos acadêmicos, trabalhos freelancers e atuação profissional em aplicações reais e sistemas em produção.',
    'Minha atuação está concentrada em **Vue.js, React, Next.js, TypeScript, Node.js e PostgreSQL**. Também possuo experiência com **C#, ASP.NET Core, Java, Spring Boot, Docker** e desenvolvimento de APIs RESTful.',
    'Trabalho desde a análise de demandas e regras de negócio até a implementação, integração, testes, refatoração e publicação das aplicações, buscando manter o código organizado, testável e fácil de evoluir.'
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
