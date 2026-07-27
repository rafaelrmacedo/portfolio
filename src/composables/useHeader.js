import { ref, onMounted, onUnmounted } from 'vue';

export function useHeader() {
  const isScrolled = ref(false);
  const isMobileMenuOpen = ref(false);
  const activeSection = ref('hero');

  const handleScroll = () => {
    isScrolled.value = window.scrollY > 30;
  };

  const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
  };

  const closeMobileMenu = () => {
    isMobileMenuOpen.value = false;
  };

  onMounted(() => {
    window.addEventListener('scroll', handleScroll);
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });

  return {
    isScrolled,
    isMobileMenuOpen,
    activeSection,
    toggleMobileMenu,
    closeMobileMenu
  };
}
