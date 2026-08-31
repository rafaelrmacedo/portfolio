<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div 
        v-if="isOpen" 
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
        @click.self="close"
      >
        <!-- modal -->
        <div class="relative w-full max-w-5xl bg-[#060c07] border-2 border-emerald-500/70 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.95),0_0_30px_rgba(0,255,102,0.25)] flex flex-col max-h-[92vh] overflow-hidden">
          
          <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#08120a] border-b-2 border-emerald-500/50">
            
            <!-- terminal header -->
            <div class="flex items-center gap-3">
              <div class="font-mono text-xs sm:text-sm text-[#d1e6d5] hidden sm:flex items-center gap-1">
                <span class="text-cyan-400">{{ data.common?.guest || 'visitante' }}@rafael</span>
                <span class="text-emerald-500">:</span>
                <span class="text-emerald-400">~/docs</span>
                <span class="text-white">$</span>
                <span class="text-emerald-300">view {{ activeCv.fileName }}</span>
              </div>
            </div>

            <div class="flex items-center gap-2 sm:gap-3 flex-wrap ml-auto">
              <!-- language -->
              <div class="flex items-center bg-emerald-500/10 border border-emerald-500/60 rounded p-0.5">
                <button 
                  v-for="lang in languages" 
                  :key="lang.id"
                  @click="currentLang = lang.id"
                  class="px-2.5 py-1 rounded font-mono text-xs transition-all duration-200 cursor-pointer"
                  :class="currentLang === lang.id 
                    ? 'bg-emerald-400 text-[#050805] font-bold shadow-[0_0_10px_rgba(0,255,102,0.5)]' 
                    : 'text-[#96be9e] hover:text-emerald-300'"
                >
                  {{ lang.label }}
                </button>
              </div>

              <!-- download -->
              <a 
                :href="activeCv.path" 
                :download="activeCv.downloadName"
                class="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/15 hover:bg-emerald-400 text-emerald-300 hover:text-[#050805] border border-emerald-500/70 hover:border-emerald-300 rounded font-mono text-xs transition-all duration-200 hover:shadow-[0_0_15px_rgba(0,255,102,0.4)] cursor-pointer"
                title="Download PDF"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                <span class="hidden sm:inline">{{ data.cvModal.download }}</span>
                <span class="sm:hidden">{{ data.cvModal.download }}</span>
              </a>

              <!-- new tab -->
              <a 
                :href="activeCv.path" 
                target="_blank" 
                rel="noopener noreferrer"
                class="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/25 text-[#a3cca9] hover:text-emerald-300 border border-emerald-500/50 hover:border-emerald-400 rounded font-mono text-xs transition-all duration-200 cursor-pointer"
                title="Open in new tab"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                <span class="hidden sm:inline">{{ data.cvModal.newTab }}</span>
              </a>

              <!-- close -->
              <button 
                @click="close"
                class="p-1.5 text-[#96be9e] hover:text-red-400 transition-colors font-mono text-sm cursor-pointer ml-1"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

          </div>

          <!-- pdf viewer -->
          <div class="relative flex-1 w-full bg-[#0b160e] min-h-[50vh] sm:min-h-[70vh]">
            <iframe 
              :key="activeCv.path"
              :src="activeCv.path" 
              class="w-full h-full min-h-[60vh] sm:min-h-[72vh] border-0 block bg-[#0a120b]"
              title="Visualizador de Currículo"
            ></iframe>
          </div>

          <!-- terminal footer -->
          <div class="px-4 py-2 bg-[#08120a] border-t-2 border-emerald-500/50 flex items-center justify-between font-mono text-xs text-[#a3cca9]">
            <span>STATUS: <strong class="text-emerald-400 font-bold">PDF_LOADED</strong></span>
            <span class="text-emerald-500">{{ data.cvModal.escHint }}</span>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useI18n } from '../composables/useI18n';

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);
const { currentLocale, data } = useI18n();

const currentLang = ref(currentLocale.value);

watch(currentLocale, (newLang) => {
  currentLang.value = newLang;
});

const languages = [
  { id: 'pt', label: 'PT-BR' },
  { id: 'en', label: 'EN' }
];

const cvMap = {
  pt: {
    fileName: 'curriculo_pt.pdf',
    path: '/CV - pt.pdf',
    downloadName: 'Rafael_Macedo_Curriculo_PT.pdf'
  },
  en: {
    fileName: 'resume_en.pdf',
    path: '/CV - en.pdf',
    downloadName: 'Rafael_Macedo_Resume_EN.pdf'
  }
};

const activeCv = computed(() => cvMap[currentLang.value] || cvMap.pt);

const close = () => {
  emit('close');
};

const handleKeyDown = (e) => {
  if (e.key === 'Escape' && props.isOpen) {
    close();
  }
};

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    currentLang.value = currentLocale.value;
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
});

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
  document.body.style.overflow = '';
});
</script>
