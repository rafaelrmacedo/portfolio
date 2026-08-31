<template>
  <header 
    class="fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md border-b"
    :class="isScrolled ? 'bg-[#040704]/90 border-emerald-500/40 shadow-[0_4px_20px_rgba(0,0,0,0.8),0_0_15px_rgba(0,255,102,0.15)]' : 'bg-[#050805]/75 border-emerald-500/15'"
  >
    <div class="max-w-7xl mx-auto px-6 h-17 flex items-center justify-between">
      
      <a 
        href="#hero" 
        class="font-mono font-bold text-[0.95rem] text-[#e2ffe9] flex items-center gap-0.5 px-2.5 py-1.5 bg-emerald-500/5 border border-emerald-500/20 rounded hover:border-emerald-400 hover:shadow-[0_0_12px_rgba(0,255,102,0.3)] hover:bg-emerald-500/10 transition-all duration-200"
        :title="data.header?.goToTop || 'Ir para o topo'"
      >
        <span class="text-cyan-400">{{ data.common?.guest || 'visitante' }}</span>
        <span class="text-emerald-700">@</span>
        <span class="text-emerald-400">rafael</span>
        <span class="text-white">:~$</span>
        <span class="text-emerald-400 animate-pulse ml-0.5">_</span>
      </a>

      <!-- links -->
      <div class="hidden md:flex items-center gap-6">
        <nav class="flex items-center gap-5">
          <a 
            v-for="item in navItems" 
            :key="item.id" 
            :href="item.href"
            class="font-mono text-sm transition-colors duration-200 px-2 py-1 relative"
            :class="activeSection === item.id 
              ? 'text-emerald-400 font-medium' 
              : 'text-[#7aa382] hover:text-emerald-400'"
          >
            <span 
              class="mr-0.5 transition-colors duration-200" 
              :class="activeSection === item.id ? 'text-emerald-500 font-medium' : 'text-emerald-700'"
            >./</span>
            <span>{{ item.label }}</span>
            <span 
              class="text-xs transition-colors duration-200" 
              :class="activeSection === item.id ? 'text-emerald-600' : 'text-emerald-900'"
            >.sh</span>

            <!-- underline animation -->
            <span 
              v-if="activeSection === item.id" 
              class="absolute bottom-0 left-2 right-2 h-[2px] bg-emerald-400 animate-pulse"
            ></span>
          </a>
        </nav>

        <!-- language switcher (desktop) -->
        <div class="flex items-center bg-emerald-500/5 border border-emerald-500/20 rounded p-0.5 font-mono text-xs">
          <button 
            @click="setLocale('pt')"
            class="px-2 py-1 rounded transition-all duration-200 cursor-pointer flex items-center gap-1"
            :class="currentLocale === 'pt' ? 'bg-emerald-400 text-[#050805] font-bold shadow-[0_0_8px_rgba(0,255,102,0.4)]' : 'text-[#7aa382] hover:text-emerald-300'"
            title="Mudar idioma para Português"
            aria-label="Português (Brasil)"
          >
            <span>🇧🇷</span>
            <span>PT</span>
          </button>
          <button 
            @click="setLocale('en')"
            class="px-2 py-1 rounded transition-all duration-200 cursor-pointer flex items-center gap-1"
            :class="currentLocale === 'en' ? 'bg-emerald-400 text-[#050805] font-bold shadow-[0_0_8px_rgba(0,255,102,0.4)]' : 'text-[#7aa382] hover:text-emerald-300'"
            title="Switch language to English"
            aria-label="English (USA)"
          >
            <span>🇺🇸</span>
            <span>EN</span>
          </button>
        </div>

        <!-- matrix toggle button (desktop) -->
        <button 
          class="font-mono text-xs text-[#e2ffe9] bg-emerald-500/5 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-500/15 hover:shadow-[0_0_10px_rgba(0,255,102,0.3)] px-3 py-1.5 rounded transition-all duration-200 cursor-pointer flex items-center gap-2"
          @click="emit('toggle-matrix')"
          :title="isMatrixActive ? 'Desativar efeito Matrix' : 'Ativar efeito Matrix'"
          :aria-label="isMatrixActive ? 'Desativar efeito Matrix' : 'Ativar efeito Matrix'"
        >
          <span>Matrix: <strong class="text-emerald-400">{{ isMatrixActive ? 'ON' : 'OFF' }}</strong></span>
        </button>
      </div>

      <!-- mobile transition menu toggle -->
      <button 
        class="md:hidden font-mono text-emerald-400 text-base px-3 py-1.5 cursor-pointer" 
        @click="toggleMobileMenu"
        :aria-expanded="isMobileMenuOpen"
        aria-label="Toggle navigation menu"
      >
        <span class="text-emerald-700">[</span>
        <span class="font-bold tracking-wider">{{ isMobileMenuOpen ? (data.header?.menuClose || 'FECHAR') : (data.header?.menuOpen || 'MENU') }}</span>
        <span class="text-emerald-700">]</span>
      </button>

    </div>

    <!-- mobile transition menu -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform -translate-y-2 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform -translate-y-2 opacity-0"
    >
      <div v-if="isMobileMenuOpen" class="md:hidden absolute top-full left-0 w-full bg-[#060a06]/95 backdrop-blur-xl border-b-2 border-emerald-600 p-6 shadow-2xl">
        <div class="flex justify-between items-center border-b border-dashed border-emerald-500/20 pb-3 mb-5 text-xs text-[#7aa382]">
          <span class="text-emerald-400 font-bold">{{ data.header.mobilePanel }}</span>
          
          <div class="flex items-center gap-2">
            <!-- language switcher (mobile) -->
            <div class="flex items-center bg-emerald-500/10 border border-emerald-500/30 rounded p-0.5 font-mono text-xs">
              <button 
                @click="setLocale('pt')"
                class="px-2 py-0.5 rounded transition-all duration-200 cursor-pointer flex items-center gap-1"
                :class="currentLocale === 'pt' ? 'bg-emerald-400 text-[#050805] font-bold' : 'text-[#7aa382] hover:text-emerald-300'"
              >
                <span>🇧🇷</span>
                <span>PT</span>
              </button>
              <button 
                @click="setLocale('en')"
                class="px-2 py-0.5 rounded transition-all duration-200 cursor-pointer flex items-center gap-1"
                :class="currentLocale === 'en' ? 'bg-emerald-400 text-[#050805] font-bold' : 'text-[#7aa382] hover:text-emerald-300'"
              >
                <span>🇺🇸</span>
                <span>EN</span>
              </button>
            </div>

            <!-- toggle -->
            <button 
              class="font-mono text-xs bg-emerald-500/10 border border-emerald-500/30 text-[#e2ffe9] px-2.5 py-1 rounded flex items-center gap-1.5 cursor-pointer"
              @click="emit('toggle-matrix')"
            >
              <span>MATRIX: <strong class="text-emerald-400">{{ isMatrixActive ? 'ON' : 'OFF' }}</strong></span>
            </button>
          </div>
        </div>

        <nav class="flex flex-col gap-3.5">
          <a 
            v-for="(item, index) in navItems" 
            :key="item.id" 
            :href="item.href"
            class="flex items-center gap-3 p-3 rounded font-mono text-sm transition-all duration-200"
            :class="activeSection === item.id 
              ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
              : 'bg-emerald-500/5 border border-emerald-500/15 text-[#7aa382] hover:bg-emerald-500/15 hover:border-emerald-400 hover:text-emerald-400'"
            @click="closeMobileMenu"
          >
            <span :class="activeSection === item.id ? 'text-cyan-300 font-bold' : 'text-cyan-400'" class="text-xs">[0{{ index + 1 }}]</span>
            <span class="flex-1 font-medium">exec ./{{ item.label }}.sh</span>
            <span class="text-emerald-400 font-bold">→</span>
          </a>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { useHeader } from '../composables/useHeader';
import { useI18n } from '../composables/useI18n';
import { navItems } from '../data/portfolioData';

const props = defineProps({
  isMatrixActive: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['toggle-matrix']);

const { isScrolled, isMobileMenuOpen, activeSection, toggleMobileMenu, closeMobileMenu } = useHeader();
const { currentLocale, setLocale, data } = useI18n();
</script>
