import { computed } from 'vue';
import { useI18n } from '../composables/useI18n';

const { data } = useI18n();

export const navItems = computed(() => data.value.header.nav);

export const heroData = computed(() => ({
  ...data.value.hero,
  avatar: '/profile.jpg',
  fallbackInitial: 'R',
  fallbackSub: 'DEV',
  socialLinks: [
    {
      name: 'Download CV',
      href: '#',
      icon: 'download',
      title: data.value.hero.buttons.cv,
      action: 'cv-modal'
    },
    {
      name: 'GitHub',
      href: 'https://github.com/rafaelrmacedo',
      icon: 'github',
      title: data.value.hero.buttons.github,
      external: true
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rafael-macedo-656057216/',
      icon: 'linkedin',
      title: data.value.hero.buttons.linkedin,
      external: true
    },
    {
      name: 'Email',
      href: 'mailto:rafaelrodriguesmacedo2004@gmail.com',
      icon: 'email',
      title: data.value.hero.buttons.email
    }
  ]
}));

export const aboutData = computed(() => data.value.about);
export const skillsData = computed(() => data.value.skills);
export const projectsData = computed(() => data.value.projects);

