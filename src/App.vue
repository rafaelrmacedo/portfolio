<template>
  <div class="relative min-h-screen flex flex-col">
    <MatrixBackground :is-active="isMatrixActive" />

    <AppHeader 
      :is-matrix-active="isMatrixActive" 
      @toggle-matrix="isMatrixActive = !isMatrixActive" 
    />

    <main class="flex-1 relative z-10">
      <HeroSection />

      <AboutSection />

      <ProjectsSection />

      <SkillsSection />
    </main>

    <footer class="border-t border-emerald-500/20 bg-[#040704]/90 py-5 font-mono text-xs text-[#7aa382] mt-10 relative z-10">
      <div class="max-w-7xl mx-auto px-6 flex justify-center items-center">
        <span>&copy; {{ new Date().getFullYear() }} RAFAEL MACEDO.</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import MatrixBackground from './components/MatrixBackground.vue';
import AppHeader from './components/AppHeader.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import SkillsSection from './components/SkillsSection.vue';

const isMatrixActive = ref(false);
</script>
