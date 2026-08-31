<template>
  <section id="about" class="py-16 max-w-7xl mx-auto px-6 relative z-10">
    <div class="bg-[#080e09]/85 border-2 border-emerald-500/40 rounded-xl p-6 sm:p-10 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_25px_rgba(0,255,102,0.1)]">
      
      <!-- terminal header -->
      <div class="font-mono text-xs text-[#7aa382] mb-6 flex items-center justify-between border-b-2 border-emerald-500/30 pb-3">
        <div class="flex items-center gap-2">
          <span class="text-cyan-400 font-bold">{{ data.common?.userPrompt || 'visitante@rafael:~$' }}</span>
          <span class="text-emerald-300">{{ aboutData.command }}</span>
        </div>
        <span class="hidden sm:inline text-emerald-500 text-[0.75rem]">STATUS: 200_OK</span>
      </div>

      <div class="space-y-10">
        
        <!-- summary -->
        <div>
          <h2 class="font-mono text-emerald-400 text-2xl font-bold mb-4 tracking-wide flex items-center gap-2">
            <span>/// {{ aboutData.title }}</span>
          </h2>
          <div class="font-mono text-sm sm:text-base leading-relaxed text-[#d1e6d5] flex flex-col gap-3 max-w-4xl">
            <p v-for="(paragraph, idx) in aboutData.summary" :key="idx" v-html="formatBioText(paragraph)"></p>
          </div>
        </div>

        <!-- experience -->
        <div class="flex flex-col gap-6 pt-2">
          <div class="flex items-center gap-2 border-b border-dashed border-emerald-500/25 pb-2">
            <span class="text-cyan-400 font-mono text-sm font-bold">&gt;</span>
            <h3 class="font-mono text-emerald-300 text-lg font-semibold tracking-wide">{{ aboutData.experienceTitle }}</h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div 
              v-for="(exp, index) in aboutData.experiences" 
              :key="index"
              class="bg-[#050b06]/80 border border-emerald-500/30 hover:border-emerald-400/60 rounded-lg p-5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,102,0.12)] relative group flex flex-col justify-between"
            >
              <div>
                <!-- experience header -->
                <div class="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 class="font-mono text-base font-bold text-[#e2ffe9] group-hover:text-emerald-300 transition-colors">
                      {{ exp.role }} <span class="text-cyan-400">@ {{ exp.company }}</span>
                    </h4>
                    <p class="font-mono text-xs text-[#7aa382] mt-0.5">{{ exp.period }}</p>
                  </div>
                  <span 
                    v-if="exp.current" 
                    class="px-2.5 py-0.5 rounded text-[0.7rem] font-mono font-bold bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 animate-pulse"
                  >
                    {{ aboutData.activeBadge }}
                  </span>
                </div>

                <p class="font-mono text-xs sm:text-sm text-[#a3cca9] mb-3 leading-relaxed">
                  {{ exp.description }}
                </p>

                <!-- highlights -->
                <ul class="font-mono text-xs sm:text-[0.82rem] text-[#c2dfc7] space-y-1.5 mb-4 list-none">
                  <li v-for="(highlight, hIdx) in exp.highlights" :key="hIdx" class="flex items-start gap-2">
                    <span class="text-emerald-400 font-bold select-none leading-none mt-1">▹</span>
                    <span>{{ highlight }}</span>
                  </li>
                </ul>
              </div>

              <!-- tags -->
              <div class="flex flex-wrap gap-1.5 pt-3 border-t border-dashed border-emerald-500/20">
                <span 
                  v-for="tag in exp.tags" 
                  :key="tag"
                  class="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 rounded text-[0.7rem] font-mono text-emerald-300"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- education -->
        <div class="flex flex-col gap-4 pt-2">
          <div class="flex items-center gap-2 border-b border-dashed border-emerald-500/25 pb-2">
            <span class="text-cyan-400 font-mono text-sm font-bold">&gt;</span>
            <h3 class="font-mono text-emerald-300 text-lg font-semibold tracking-wide">{{ aboutData.educationTitle }}</h3>
          </div>

          <div class="bg-[#050b06]/80 border border-emerald-500/30 hover:border-emerald-400/50 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-cyan-400 font-mono text-xs font-bold">[{{ aboutData.education.badge }}]</span>
                <span class="text-emerald-400 text-xs font-mono font-medium">{{ aboutData.education.status }}</span>
              </div>
              <h4 class="font-mono text-base sm:text-lg font-bold text-[#e2ffe9]">
                {{ aboutData.education.degree }}
              </h4>
              <p class="font-mono text-sm text-emerald-300 mt-0.5">
                {{ aboutData.education.institution }}
              </p>
            </div>
            <div class="sm:text-right">
              <span class="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded text-xs font-mono text-[#a3cca9]">
                {{ aboutData.education.period }}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { aboutData } from '../data/portfolioData';
import { useI18n } from '../composables/useI18n';
import { formatBioText } from '../utils/formatters';

const { data } = useI18n();
</script>
