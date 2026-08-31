<template>
  <section id="projects" class="py-16 max-w-7xl mx-auto px-6 relative z-10">
    <div class="bg-[#080e09]/85 border-2 border-emerald-500/40 rounded-xl p-6 sm:p-10 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_25px_rgba(0,255,102,0.1)]">
      
      <!-- terminal header -->
      <div class="font-mono text-xs text-[#7aa382] mb-6 flex items-center justify-between border-b-2 border-emerald-500/30 pb-3">
        <div class="flex items-center gap-2">
          <span class="text-cyan-400 font-bold">{{ data.common?.userPrompt || 'visitante@rafael:~$' }}</span>
          <span class="text-emerald-300">{{ projectsData.command }}</span>
        </div>
        <span class="hidden sm:inline text-emerald-500 text-[0.75rem]">REPOS_FOUND: {{ projectsData.projects?.length || 0 }}</span>
      </div>

      <div>
        <h2 class="font-mono text-emerald-400 text-2xl font-bold mb-2 tracking-wide flex items-center gap-2">
          <span>/// {{ projectsData.title }}</span>
        </h2>

        <!-- projects grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div 
            v-for="project in (projectsData.projects || [])" 
            :key="project.id"
            class="bg-[#050b06]/80 border border-emerald-500/30 hover:border-emerald-400/70 rounded-lg p-6 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,255,102,0.15)] flex flex-col justify-between group"
          >
            <div>
              <!-- project header -->
              <div class="flex items-start justify-between gap-3 mb-2.5">
                <div>
                  <h3 class="font-mono text-lg sm:text-xl font-bold text-[#e2ffe9] group-hover:text-emerald-300 transition-colors flex items-center gap-2">
                    <span class="text-cyan-400 text-sm font-bold">&gt;</span>
                    <span>{{ project.name }}</span>
                  </h3>
                  <p class="font-mono text-xs text-cyan-400 mt-1 font-medium">
                    {{ project.tagline }}
                  </p>
                </div>

                <!-- project links -->
                <a 
                  :href="project.github" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="p-2 rounded bg-emerald-500/10 hover:bg-emerald-400 text-emerald-300 hover:text-[#050805] border border-emerald-500/30 hover:border-emerald-300 transition-all duration-200 cursor-pointer flex-shrink-0"
                  :title="projectsData.viewOnGithub"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                    <path d="M9 18c-4.51 2-5-2-7-2"/>
                  </svg>
                </a>
              </div>

              <p class="font-mono text-xs sm:text-sm text-[#a3cca9] mb-4 leading-relaxed">
                {{ project.description }}
              </p>

              <!-- highlights -->
              <ul class="font-mono text-xs sm:text-[0.82rem] text-[#c2dfc7] space-y-2 mb-5 list-none">
                <li v-for="(highlight, hIdx) in project.highlights" :key="hIdx" class="flex items-start gap-2">
                  <span class="text-emerald-400 font-bold select-none leading-none mt-1">▹</span>
                  <span>{{ highlight }}</span>
                </li>
              </ul>
            </div>

            <div>
              <!-- tech tags -->
              <div class="flex flex-wrap gap-1.5 pt-4 border-t border-dashed border-emerald-500/20 mb-4">
                <span 
                  v-for="tech in project.technologies" 
                  :key="tech"
                  class="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 rounded text-[0.7rem] font-mono text-emerald-300"
                >
                  #{{ tech }}
                </span>
              </div>

              <!-- repo link button -->
              <a 
                :href="project.github" 
                target="_blank" 
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-400 font-mono text-xs transition-all duration-200 cursor-pointer"
              >
                <span>git clone {{ project.name.toLowerCase().replace(/\s+/g, '-') }}</span>
                <span class="text-emerald-400 font-bold">→</span>
              </a>
            </div>

          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { projectsData } from '../data/portfolioData';
import { useI18n } from '../composables/useI18n';

const { data } = useI18n();
</script>
