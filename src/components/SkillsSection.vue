<template>
  <section id="skills" class="py-16 max-w-7xl mx-auto px-6 relative z-10">
    <div class="bg-[#080e09]/85 border-2 border-emerald-500/40 rounded-xl p-6 sm:p-10 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_25px_rgba(0,255,102,0.1)]">
      
      <!-- terminal header -->
      <div class="font-mono text-xs text-[#7aa382] mb-6 flex items-center justify-between border-b-2 border-emerald-500/30 pb-3">
        <div class="flex items-center gap-2">
          <span class="text-cyan-400 font-bold">guest@rafael:~$</span>
          <span class="text-emerald-300">{{ skillsData.command }}</span>
        </div>
        <span class="hidden sm:inline text-emerald-500 text-[0.75rem]">PARSED_STACK: OK</span>
      </div>

      <div>
        <h2 class="font-mono text-emerald-400 text-2xl font-bold mb-2 tracking-wide flex items-center gap-2">
          <span>/// {{ skillsData.title }}</span>
        </h2>
        <p class="font-mono text-xs sm:text-sm text-[#7aa382] mb-8">
          Tecnologias, ferramentas, linguagens e metodologias aplicadas no dia a dia em projetos reais e microsserviços em produção.
        </p>

        <!-- skills grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          <div 
            v-for="category in skillsData.categories" 
            :key="category.name"
            class="bg-[#050b06]/80 border border-emerald-500/30 hover:border-emerald-400/70 rounded-lg p-5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,102,0.15)] flex flex-col group"
          >
            <!-- category title -->
            <div class="flex items-center justify-between border-b border-dashed border-emerald-500/20 pb-2.5 mb-3.5">
              <h3 class="font-mono text-sm font-bold text-[#e2ffe9] group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
                <span class="text-cyan-400 font-bold">[+]</span>
                <span>{{ category.name }}</span>
              </h3>
              <span class="text-[0.7rem] font-mono text-emerald-600 font-semibold">{{ category.skills.length }} items</span>
            </div>

            <!-- skills list -->
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="skill in category.skills" 
                :key="skill"
                class="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/25 hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-200 text-emerald-300 rounded font-mono text-xs transition-all duration-200 cursor-default"
              >
                {{ skill }}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { skillsData } from '../data/portfolioData';
</script>
