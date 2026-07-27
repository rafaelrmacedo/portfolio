<template>
  <section id="hero" class="pt-32 pb-20 min-h-[calc(100vh-70px)] flex items-center relative">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 lg:gap-16 items-center w-full">
      
      <div class="flex justify-center">
        <div class="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-1.5 bg-[radial-gradient(circle_at_center,rgba(0,255,102,0.15),rgba(5,8,5,0.9))] border-2 border-emerald-500/35 shadow-[0_0_35px_rgba(0,255,102,0.2),inset_0_0_20px_rgba(0,255,102,0.15)] hover:border-emerald-400 hover:shadow-[0_0_50px_rgba(0,255,102,0.4),inset_0_0_30px_rgba(0,255,102,0.25)] hover:scale-[1.02] transition-all duration-300">
          <img 
            :src="heroData.avatar" 
            @error="handleImageError"
            :alt="`Foto de perfil de ${heroData.name} - ${heroData.role}`" 
            class="w-full h-full object-cover rounded-full block"
          />
          <!-- fallback da imagem -->
          <div v-if="imageError" class="absolute inset-1.5 rounded-full bg-[#08120a] flex flex-col items-center justify-center text-emerald-400">
            <span class="font-mono text-7xl font-bold leading-none drop-shadow-[0_0_20px_rgba(0,255,102,0.5)]">{{ heroData.fallbackInitial }}</span>
            <span class="font-mono text-xs tracking-widest text-cyan-400 mt-1">{{ heroData.fallbackSub }}</span>
          </div>
        </div>
      </div>

      <div class="flex flex-col text-center lg:text-left">
        <h1 class="font-mono text-3xl sm:text-4xl lg:text-4.5xl font-normal text-[#e2ffe9] mb-1 tracking-tight">
          {{ heroData.greeting }} <span class="text-emerald-400 font-bold drop-shadow-[0_0_15px_rgba(0,255,102,0.4)]">{{ heroData.name }}</span>
        </h1>
        
        <h2 class="font-mono text-lg sm:text-xl text-cyan-400 font-medium mb-6 drop-shadow-[0_0_10px_rgba(0,240,255,0.3)]">
          {{ heroData.role }}
        </h2>

        <div class="font-mono text-sm sm:text-base leading-relaxed text-[#d1e6d5] flex flex-col gap-4 mb-8">
          <p v-for="(paragraph, idx) in heroData.bio" :key="idx" v-html="formatBioText(paragraph)"></p>
        </div>

        <!-- botoes -->
        <div class="flex items-center justify-center lg:justify-start gap-4">
          <a 
            v-for="link in heroData.socialLinks" 
            :key="link.name"
            :href="link.href" 
            :target="link.external ? '_blank' : '_self'"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="w-12 h-12 rounded-full bg-emerald-500/5 border border-emerald-500/25 text-[#e2ffe9] flex items-center justify-center hover:bg-emerald-400 hover:text-[#050805] hover:border-emerald-300 hover:shadow-[0_0_20px_rgba(0,255,102,0.6)] transition-all duration-300 backdrop-blur-md cursor-pointer" 
            :title="link.title"
            :aria-label="link.title"
          >
            <!-- download CV -->
            <svg v-if="link.icon === 'download'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>

            <!-- github -->
            <svg v-else-if="link.icon === 'github'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
              <path d="M9 18c-4.51 2-5-2-7-2"/>
            </svg>

            <!-- linkedin -->
            <svg v-else-if="link.icon === 'linkedin'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>

            <!-- email -->
            <svg v-else-if="link.icon === 'email'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
          </a>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { heroData } from '../data/portfolioData';
import { useImageFallback } from '../utils/imageHandler';
import { formatBioText } from '../utils/formatters';

const { imageError, handleImageError } = useImageFallback();
</script>
