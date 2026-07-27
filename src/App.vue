<template>
  <div class="relative min-h-screen flex flex-col">
    <MatrixBackground :is-active="isMatrixActive" />

    <AppHeader 
      :is-matrix-active="isMatrixActive" 
      @toggle-matrix="isMatrixActive = !isMatrixActive" 
    />

    <main class="flex-1 relative z-10">
      <HeroSection />

      <section id="about" class="py-16 max-w-7xl mx-auto px-6">
        <div class="bg-[#080e09]/80 border border-dashed border-emerald-500/25 rounded-lg p-8 backdrop-blur-md">
          <div class="font-mono text-xs text-[#7aa382] mb-3 flex gap-2">
            <span class="text-emerald-400 font-bold">guest@rafael:~$</span>
            <span>cat ./Sobre mim.md</span>
          </div>
          <h2 class="font-mono text-emerald-400 text-xl font-bold mb-2 tracking-wide">/// Sobre mim</h2>
          <p class="text-[#7aa382] text-sm">
            Seção em carregamento... (Em breve: trajetória profissional, filosofia de código limpo e histórico de sistemas).
          </p>
        </div>
      </section>

      <section id="projects" class="py-16 max-w-7xl mx-auto px-6">
        <div class="bg-[#080e09]/80 border border-dashed border-emerald-500/25 rounded-lg p-8 backdrop-blur-md">
          <div class="font-mono text-xs text-[#7aa382] mb-3 flex gap-2">
            <span class="text-emerald-400 font-bold">guest@rafael:~$</span>
            <span>ls -la ./projects/</span>
          </div>
          <h2 class="font-mono text-emerald-400 text-xl font-bold mb-2 tracking-wide">/// Projetos</h2>
          <p class="text-[#7aa382] text-sm">
            Seção em carregamento... (Em breve: portfólio de projetos fullstack, demos interativos e métricas de desempenho).
          </p>
        </div>
      </section>

      <section id="skills" class="py-16 max-w-7xl mx-auto px-6">
        <div class="bg-[#080e09]/80 border border-dashed border-emerald-500/25 rounded-lg p-8 backdrop-blur-md">
          <div class="font-mono text-xs text-[#7aa382] mb-3 flex gap-2">
            <span class="text-emerald-400 font-bold">guest@rafael:~$</span>
            <span>./Habilidades.sh</span>
          </div>
          <h2 class="font-mono text-emerald-400 text-xl font-bold mb-2 tracking-wide">/// Habilidades & Tecnologias</h2>
          <p class="text-[#7aa382] text-sm">
            Seção em carregamento... (Em breve: radar de tecnologias, arquiteturas e certificações).
          </p>
        </div>
      </section>

      <ContactSection />
    </main>

    <footer class="border-t border-emerald-500/20 bg-[#040704]/90 py-5 font-mono text-xs text-[#7aa382] mt-10 relative z-10">
      <div class="max-w-7xl mx-auto px-6 flex justify-center items-center">
        <span>&copy; {{ new Date().getFullYear() }} RAFAEL.</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import MatrixBackground from './components/MatrixBackground.vue';
import AppHeader from './components/AppHeader.vue';
import HeroSection from './components/HeroSection.vue';
import ContactSection from './components/ContactSection.vue';

const isMatrixActive = ref(false);
</script>
