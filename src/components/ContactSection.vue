<template>
  <section id="contact" class="py-16 max-w-7xl mx-auto px-6 relative z-10">
    <div class="bg-[#080e09]/85 border border-dashed border-emerald-500/30 rounded-xl p-6 sm:p-10 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(0,255,102,0.08)]">
      
      <div class="font-mono text-xs text-[#7aa382] mb-4 flex items-center justify-between border-b border-dashed border-emerald-500/20 pb-3">
        <div class="flex items-center gap-2">
          <span class="text-emerald-400 font-bold">guest@rafael:~$</span>
          <span class="text-emerald-200">./Mandar mensagem.sh</span>
        </div>
        <span class="hidden sm:inline text-emerald-600 text-[0.7rem]">STATUS: READY_TO_SEND</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 items-start">
        
        <div>
          <h2 class="font-mono text-emerald-400 text-2xl font-bold mb-2 tracking-wide flex items-center gap-2">
            <span>/// Contato</span>
          </h2>
          <p class="font-mono text-sm text-[#7aa382] mb-6">
            Envie uma mensagem direta. Respondo rapidamente para propostas, projetos ou networking.
          </p>

          <div v-if="submitSuccess" class="mb-6 p-4 bg-emerald-500/10 border border-emerald-400/40 rounded-lg text-emerald-300 font-mono text-sm flex items-center justify-between animate-fadeIn">
            <div class="flex items-center gap-2">
              <span class="text-emerald-400 font-bold">✓</span>
              <span>Mensagem enviada com sucesso! Em breve entrarei em contato.</span>
            </div>
            <button @click="submitSuccess = false" class="text-emerald-500 hover:text-emerald-300 font-bold text-xs ml-3 cursor-pointer">
              [FECHAR]
            </button>
          </div>

          <div v-if="errorMessage" class="mb-6 p-4 bg-red-500/10 border border-red-400/40 rounded-lg text-red-300 font-mono text-sm flex items-center justify-between animate-fadeIn">
            <div class="flex items-center gap-2">
              <span class="text-red-400 font-bold">✕</span>
              <span>{{ errorMessage }}</span>
            </div>
            <button @click="errorMessage = ''" class="text-red-400 hover:text-red-200 font-bold text-xs ml-3 cursor-pointer">
              [FECHAR]
            </button>
          </div>  

          <form @submit.prevent="handleSubmit" class="font-mono flex flex-col gap-4">
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs text-emerald-400 font-medium mb-1.5">
                  <span class="text-emerald-600 mr-1">></span>Seu Nome:
                </label>
                <input 
                  v-model="form.name"
                  type="text" 
                  required
                  placeholder="ex: João Silva"
                  class="w-full bg-[#040704] border border-emerald-500/25 rounded px-3.5 py-2.5 text-sm text-[#e2ffe9] placeholder-emerald-900/60 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_10px_rgba(0,255,102,0.3)] transition-all"
                />
              </div>

              <div>
                <label class="block text-xs text-emerald-400 font-medium mb-1.5">
                  <span class="text-emerald-600 mr-1">></span>Seu E-mail:
                </label>
                <input 
                  v-model="form.email"
                  type="email" 
                  required
                  placeholder="seu.email@dominio.com"
                  class="w-full bg-[#040704] border border-emerald-500/25 rounded px-3.5 py-2.5 text-sm text-[#e2ffe9] placeholder-emerald-900/60 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_10px_rgba(0,255,102,0.3)] transition-all"
                />
              </div>
            </div>

            <div>
              <label class="block text-xs text-emerald-400 font-medium mb-1.5">
                <span class="text-emerald-600 mr-1">></span>Assunto:
              </label>
              <input 
                v-model="form.subject"
                type="text" 
                required
                placeholder="ex: Proposta de Projeto / Oportunidade"
                class="w-full bg-[#040704] border border-emerald-500/25 rounded px-3.5 py-2.5 text-sm text-[#e2ffe9] placeholder-emerald-900/60 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_10px_rgba(0,255,102,0.3)] transition-all"
              />
            </div>

            <div>
              <label class="block text-xs text-emerald-400 font-medium mb-1.5">
                <span class="text-emerald-600 mr-1">></span>Mensagem:
              </label>
              <textarea 
                v-model="form.message"
                required
                rows="5"
                placeholder="Escreva os detalhes da sua mensagem..."
                class="w-full bg-[#040704] border border-emerald-500/25 rounded px-3.5 py-2.5 text-sm text-[#e2ffe9] placeholder-emerald-900/60 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_10px_rgba(0,255,102,0.3)] transition-all resize-y"
              ></textarea>
            </div>

            <div>
              <button 
                type="submit" 
                :disabled="isSubmitting"
                class="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/60 text-emerald-400 hover:bg-emerald-400 hover:text-[#050805] hover:shadow-[0_0_20px_rgba(0,255,102,0.5)] font-semibold text-sm px-6 py-3 rounded transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="!isSubmitting">> Enviar Mensagem</span>
                <span v-else class="flex items-center gap-2">
                  <span class="inline-block w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></span>
                  Enviando mensagem...
                </span>
              </button>
            </div>

          </form>
        </div>

        <div class="bg-[#040704]/90 border border-emerald-500/20 rounded-lg p-6 font-mono text-sm flex flex-col gap-5">
          <div class="text-xs text-emerald-500 font-bold border-b border-emerald-500/20 pb-2">
            /// DIRETO_INFO
          </div>

          <div>
            <span class="text-xs text-[#7aa382] block mb-1">E-mail Direto:</span>
            <a href="mailto:contato@rafael.dev" class="text-emerald-400 hover:underline break-all">
              contato@rafael.dev
            </a>
          </div>

          <div>
            <span class="text-xs text-[#7aa382] block mb-1">Localização:</span>
            <span class="text-[#e2ffe9]">São Paulo, SP - Brasil</span>
          </div>

          <div>
            <span class="text-xs text-[#7aa382] block mb-1">Redes Sociais:</span>
            <div class="flex flex-col gap-2 mt-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" class="text-xs text-[#7aa382] hover:text-emerald-400 flex items-center gap-2 transition-colors">
                <span class="text-emerald-600">--</span> GitHub Profile
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" class="text-xs text-[#7aa382] hover:text-emerald-400 flex items-center gap-2 transition-colors">
                <span class="text-emerald-600">--</span> LinkedIn Profile
              </a>
            </div>
          </div>

          <div class="mt-2 pt-4 border-t border-emerald-500/15 text-xs text-emerald-600">
            <span>● DISPONÍVEL PARA FREELANCE & CONTRATAÇÃO</span>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue';

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const isSubmitting = ref(false);
const submitSuccess = ref(false);
const errorMessage = ref('');

const handleSubmit = async () => {
  isSubmitting.value = true;
  submitSuccess.value = false;
  errorMessage.value = '';

  const apiKey = import.meta.env.VITE_WEB3FORMS_KEY;

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: apiKey,
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
        from_name: 'Portfólio Web'
      })
    });

    const result = await response.json();

    if (result.success) {
      submitSuccess.value = true;
      form.name = '';
      form.email = '';
      form.subject = '';
      form.message = '';
    } else {
      errorMessage.value = result.message || 'Erro ao enviar mensagem. Tente novamente.';
    }
  } catch (error) {
    errorMessage.value = 'Falha de conexão ao enviar e-mail. Tente novamente.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>
