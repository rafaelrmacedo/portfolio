import { ref, onMounted, onUnmounted } from 'vue';

export function useHeader() {
  const isScrolled = ref(false);
  const isMobileMenuOpen = ref(false);
  const activeSection = ref('hero');

  const updateActiveSection = () => {
    isScrolled.value = window.scrollY > 30;

    const sections = ['hero', 'about', 'projects', 'skills', 'contact'];

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
      activeSection.value = sections[sections.length - 1];
      return;
    }

    for (let i = sections.length - 1; i >= 0; i--) {
      const sectionEl = document.getElementById(sections[i]);
      if (sectionEl) {
        const rect = sectionEl.getBoundingClientRect();
        if (rect.top <= 160) {
          activeSection.value = sections[i];
          break;
        }
      }
    }
  };

  const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
  };

  const closeMobileMenu = () => {
    isMobileMenuOpen.value = false;
  };

  onMounted(() => {
    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', updateActiveSection);
    window.removeEventListener('resize', updateActiveSection);
  });

  return {
    isScrolled,
    isMobileMenuOpen,
    activeSection,
    toggleMobileMenu,
    closeMobileMenu
  };
}
