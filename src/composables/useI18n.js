import { ref, computed } from 'vue';
import pt from '../i18n/pt.json';
import en from '../i18n/en.json';

const translations = { pt, en };

const initialLocale = (() => {
  const saved = typeof window !== 'undefined' ? localStorage.getItem('preferred_locale') : null;
  return saved === 'en' || saved === 'pt' ? saved : 'pt';
})();

const currentLocale = ref(initialLocale);

export function useI18n() {
  const setLocale = (lang) => {
    if (lang === 'pt' || lang === 'en') {
      currentLocale.value = lang;
      if (typeof window !== 'undefined') {
        localStorage.setItem('preferred_locale', lang);
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
      }
    }
  };

  const t = (path) => {
    const keys = path.split('.');
    let current = translations[currentLocale.value] || translations.pt;
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return path;
      }
    }
    return current;
  };

  const data = computed(() => translations[currentLocale.value] || translations.pt);

  return {
    currentLocale,
    setLocale,
    t,
    data
  };
}
